const { withMainApplication, withMainActivity, withAndroidColors, withAndroidStyles, withGradleProperties } = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

// ============================================================================
// ВСПОМОГАТЕЛЬНАЯ ФУНКЦИЯ ДЛЯ ВСТАВКИ ИМПОРТОВ
// ============================================================================
function insertImport(content, importStatement) {
  const lastImportIdx = content.lastIndexOf('import ');
  if (lastImportIdx !== -1) {
    const endOfLine = content.indexOf('\n', lastImportIdx);
    return content.slice(0, endOfLine + 1) + importStatement + content.slice(endOfLine + 1);
  } else {
    const packageIdx = content.indexOf('package ');
    if (packageIdx !== -1) {
      const endOfPackage = content.indexOf('\n', packageIdx);
      return content.slice(0, endOfPackage + 1) + importStatement + content.slice(endOfPackage + 1);
    } else {
      return importStatement + content;
    }
  }
}

// ============================================================================
// ОСНОВНОЙ ПЛАГИН
// ============================================================================
module.exports = function withFintrackAndroid(config) {
  if (!config.modRequest || !config.modRequest.platformProjectRoot) {
    return config;
  }

  const androidPath = config.modRequest.platformProjectRoot;
  const pluginRoot = path.join(__dirname, 'customSplash');

  function copyFolderSync(src, dest) {
    fs.mkdirSync(dest, { recursive: true });
    fs.cpSync(src, dest, { recursive: true, force: true });
  }

  // Копирование Java/Kotlin классов
  const javaSource = path.join(pluginRoot, 'java');
  const javaTarget = path.join(androidPath, 'app', 'src', 'main', 'java');
  if (fs.existsSync(javaSource)) {
    copyFolderSync(javaSource, javaTarget);
  }

  // Копирование ресурсов
  const resSource = path.join(pluginRoot, 'res');
  const resTarget = path.join(androidPath, 'app', 'src', 'main', 'res');
  if (fs.existsSync(resSource)) {
    copyFolderSync(resSource, resTarget);
  }

  // ============================================================================
  // 1. MainApplication.kt
  // ============================================================================
  config = withMainApplication(config, config => {
    const packageName = config.android.package;
    const packagePath = packageName.replace(/\./g, path.sep);
    const appFile = path.join(androidPath, 'app', 'src', 'main', 'java', packagePath, 'MainApplication.kt');

    if (fs.existsSync(appFile)) {
      let content = fs.readFileSync(appFile, 'utf8');

      if (!content.includes('import com.fintrack.mobile.splash.SplashPackage')) {
        content = insertImport(content, 'import com.fintrack.mobile.splash.SplashPackage\n');
      }

      if (!content.includes('add(SplashPackage())')) {
        content = content.replace(/\.apply\s*\{/, '$&\n          add(SplashPackage())');
      }

      fs.writeFileSync(appFile, content);
    }
    return config;
  });

  // ============================================================================
  // 2. MainActivity.kt
  // ============================================================================
  config = withMainActivity(config, config => {
    const packageName = config.android.package;
    const packagePath = packageName.replace(/\./g, path.sep);
    const activityFile = path.join(androidPath, 'app', 'src', 'main', 'java', packagePath, 'MainActivity.kt');

    if (fs.existsSync(activityFile)) {
      let content = fs.readFileSync(activityFile, 'utf8');

      if (!content.includes('import com.fintrack.mobile.splash.SplashViewManager')) {
        content = insertImport(content, 'import com.fintrack.mobile.splash.SplashViewManager\n');
      }

      if (!content.includes('SplashViewManager.show')) {
        content = content.replace(/super\.onCreate\s*\([^)]*\)\s*;?/, '$&\n        SplashViewManager.show(this)');
      }

      fs.writeFileSync(activityFile, content);
    }
    return config;
  });

  // ============================================================================
  // 3. colors.xml
  // ============================================================================
  config = withAndroidColors(config, config => {
    const colors = config.modResults.resources.color || [];

    const addOrUpdateColor = (name, value) => {
      const existingColor = colors.find(c => c.$.name === name);
      if (existingColor) {
        existingColor._ = value;
      } else {
        colors.push({ $: { name: name }, _: value });
      }
    };

    addOrUpdateColor('splashscreen_background', '#F0EDE5');
    addOrUpdateColor('iconBackground', '#F0EDE5');
    addOrUpdateColor('colorPrimary', '#584738');

    config.modResults.resources.color = colors;
    return config;
  });

  // ============================================================================
  // 4. styles.xml
  // ============================================================================
  config = withAndroidStyles(config, config => {
    const resources = config.modResults.resources;
    if (!resources.style) resources.style = [];

    function mergeStyle(styleName, parentName, newAttrs) {
      let style = resources.style.find(s => s.$.name === styleName);
      if (!style) {
        style = { $: { name: styleName, parent: parentName }, item: [] };
        resources.style.push(style);
      } else if (parentName) {
        style.$.parent = parentName;
      }
      if (!Array.isArray(style.item)) style.item = [];

      Object.entries(newAttrs).forEach(([name, value]) => {
        const existing = style.item.find(it => it.$.name === name);
        if (existing) {
          existing._ = value;
        } else {
          style.item.push({ $: { name: name }, _: value });
        }
      });
    }

    mergeStyle('AppTheme', 'Theme.AppCompat.DayNight.NoActionBar', {
      'android:editTextBackground': '@drawable/rn_edit_text_material',
      colorPrimary: '@color/colorPrimary',
      'android:statusBarColor': '@android:color/transparent',
      'android:navigationBarColor': '@android:color/transparent',
    });

    mergeStyle('Theme.App.SplashScreen', 'AppTheme', {
      'android:windowBackground': '@color/splashscreen_background',
    });

    config.modResults.resources = resources;
    return config;
  });

  // ============================================================================
  // 5. gradle.properties
  // ============================================================================
  config = withGradleProperties(config, config => {
    const properties = config.modResults;

    function setProp(key, value) {
      const idx = properties.findIndex(p => p.type === 'property' && p.key === key);
      if (idx !== -1) {
        properties[idx].value = value;
      } else {
        properties.push({ type: 'property', key, value });
      }
    }

    setProp('org.gradle.jvmargs', '-Xmx4096m -XX:MaxMetaspaceSize=512m');
    setProp('reactNativeArchitectures', 'armeabi-v7a,arm64-v8a,x86_64');
    setProp('REANIMATED_BUILD_FROM_SOURCE', 'false');

    return config;
  });

  return config;
};
