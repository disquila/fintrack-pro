const { withMainApplication, withMainActivity, withAndroidColors, withAndroidStyles, withGradleProperties, withDangerousMod } = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

function insertImport(content, importStatement) {
  const trimmed = importStatement.trim();
  if (content.includes(trimmed)) return content;
  const lastImportIdx = content.lastIndexOf('import ');
  if (lastImportIdx !== -1) {
    const endOfLine = content.indexOf('\n', lastImportIdx);
    return content.slice(0, endOfLine + 1) + importStatement + content.slice(endOfLine + 1);
  }
  const packageIdx = content.indexOf('package ');
  if (packageIdx !== -1) {
    const endOfPackage = content.indexOf('\n', packageIdx);
    return content.slice(0, endOfPackage + 1) + importStatement + content.slice(endOfPackage + 1);
  }
  return importStatement + content;
}

module.exports = function withFintrackAndroid(config) {
  config = withDangerousMod(config, [
    'android',
    async config => {
      const androidPath = config.modRequest.platformProjectRoot;
      const pluginRoot = path.join(__dirname, 'customSplash');

      console.log('[withFintrackAndroid] platformProjectRoot:', androidPath);

      const copyFolderSync = (src, dest) => {
        fs.mkdirSync(dest, { recursive: true });
        fs.cpSync(src, dest, { recursive: true, force: true });
      };

      const javaSource = path.join(pluginRoot, 'java');
      const javaTarget = path.join(androidPath, 'app', 'src', 'main', 'java');
      if (fs.existsSync(javaSource)) {
        copyFolderSync(javaSource, javaTarget);
      }

      const resSource = path.join(pluginRoot, 'res');
      const resTarget = path.join(androidPath, 'app', 'src', 'main', 'res');
      if (fs.existsSync(resSource)) {
        copyFolderSync(resSource, resTarget);
      }

      // ИСПРАВЛЕНИЕ: Подставляем правильный пакет в импорт R
      const packageName = config.android.package;
      const splashDir = path.join(javaTarget, 'com', 'fintrack', 'mobile', 'splash');

      if (fs.existsSync(splashDir)) {
        const files = fs.readdirSync(splashDir);
        for (const file of files) {
          if (file.endsWith('.kt') || file.endsWith('.java')) {
            const filePath = path.join(splashDir, file);
            let content = fs.readFileSync(filePath, 'utf8');

            if (content.includes('import com.fintrack.mobile.R')) {
              content = content.replace('import com.fintrack.mobile.R', `import ${packageName}.R`);
              fs.writeFileSync(filePath, content);
            }
          }
        }
      }

      return config;
    },
  ]);

  config = withMainApplication(config, config => {
    let contents = config.modResults.contents;
    if (!contents.includes('com.fintrack.mobile.splash.SplashPackage')) {
      contents = insertImport(contents, 'import com.fintrack.mobile.splash.SplashPackage\n');
    }
    if (!contents.includes('add(SplashPackage())')) {
      if (/PackageList\(this\)\.packages\.apply\s*\{/.test(contents)) {
        contents = contents.replace(/PackageList\(this\)\.packages\.apply\s*\{/, m => `${m}\n              add(SplashPackage())`);
      }
    }
    config.modResults.contents = contents;
    return config;
  });

  config = withMainActivity(config, config => {
    let contents = config.modResults.contents;

    // 🔥 УДАЛЯЕМ КОД EXPO-SPLASH-SCREEN
    // Это оставит генерацию картинок, но уберет конфликт с вашим SplashViewManager
    contents = contents.replace(/\/\/ @generated begin expo-splashscreen[\s\S]*?\/\/ @generated end expo-splashscreen\n?/g, '');
    contents = contents.replace(/import expo\.modules\.splashscreen\.SplashScreenManager\n?/g, '');

    if (!contents.includes('com.fintrack.mobile.splash.SplashViewManager')) {
      contents = insertImport(contents, 'import com.fintrack.mobile.splash.SplashViewManager\n');
    }

    if (!contents.includes('SplashViewManager.show')) {
      const regex = /(override\s+fun\s+onCreate\s*\([^)]*\)\s*\{[\s\S]*?super\.onCreate\s*\([^)]*\))/;
      if (regex.test(contents)) {
        contents = contents.replace(regex, '$1\n        SplashViewManager.show(this)');
      }
    }
    config.modResults.contents = contents;
    return config;
  });

  config = withAndroidColors(config, config => {
    const colors = config.modResults.resources.color || [];
    const upsert = (name, value) => {
      const existing = colors.find(c => c.$.name === name);
      if (existing) existing._ = value;
      else colors.push({ $: { name }, _: value });
    };
    upsert('splashscreen_background', '#F0EDE5');
    upsert('iconBackground', '#F0EDE5');
    upsert('colorPrimary', '#584738');
    config.modResults.resources.color = colors;
    return config;
  });

  config = withAndroidStyles(config, config => {
    const resources = config.modResults.resources;
    if (!resources.style) resources.style = [];
    const merge = (name, parent, attrs) => {
      let style = resources.style.find(s => s.$.name === name);
      if (!style) {
        style = { $: { name, ...(parent ? { parent } : {}) }, item: [] };
        resources.style.push(style);
      } else if (parent) {
        style.$.parent = parent;
      }
      if (!Array.isArray(style.item)) style.item = [];
      for (const [k, v] of Object.entries(attrs)) {
        const existing = style.item.find(it => it.$.name === k);
        if (existing) existing._ = v;
        else style.item.push({ $: { name: k }, _: v });
      }
    };
    merge('AppTheme', 'Theme.AppCompat.DayNight.NoActionBar', {
      'android:editTextBackground': '@drawable/rn_edit_text_material',
      colorPrimary: '@color/colorPrimary',
      'android:statusBarColor': '@android:color/transparent',
      'android:navigationBarColor': '@android:color/transparent',
    });
    merge('Theme.App.SplashScreen', 'AppTheme', {
      'android:windowBackground': '@color/splashscreen_background',
    });
    config.modResults.resources = resources;
    return config;
  });

  config = withGradleProperties(config, config => {
    const props = config.modResults;
    const set = (key, value) => {
      const idx = props.findIndex(p => p.type === 'property' && p.key === key);
      if (idx !== -1) props[idx].value = value;
      else props.push({ type: 'property', key, value });
    };
    set('org.gradle.jvmargs', '-Xmx4096m -XX:MaxMetaspaceSize=512m');
    set('reactNativeArchitectures', 'armeabi-v7a,arm64-v8a,x86_64');
    set('REANIMATED_BUILD_FROM_SOURCE', 'false');
    return config;
  });

  return config;
};
