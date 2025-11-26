import { View } from 'react-native';
import { Colors } from '../constants/Colors.js';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SafeScreen = ({ children }) => {
  const insets = useSafeAreaInsets();

  return (
    <View
 style={{
        paddingTop: insets.top,
        flex: 1,
        backgroundColor: Colors.light.background,
      }}
>
      {children}
    </View>
  );
};

export default SafeScreen;
