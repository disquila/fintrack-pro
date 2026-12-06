import { ActivityIndicator, Text, View } from 'react-native';
import { useIsFetching } from '@tanstack/react-query';

import { Fixed } from '@fintrack-pro/shared/ui/mobile';

const shadowStyle = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.1,
  shadowRadius: 6,
  elevation: 4,
};

export function GlobalLoadingBar() {
  const isFetching = useIsFetching();
  if (isFetching === 0) return null;

  return (
    <Fixed position={'top'} className={'z-[9999] items-center pt-2 pointer-events-none'}>
      <View className={'flex-row items-center gap-2 px-4 py-2.5 bg-white rounded-full'} style={shadowStyle}>
        <ActivityIndicator size={'small'} color={'#7e8772'} />
        <Text className={'text-sm text-mahogany font-medium'}>Загрузка...</Text>
      </View>
    </Fixed>
  );
}
