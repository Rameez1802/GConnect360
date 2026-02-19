import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import { TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export default function useTabHeaderTitle(
  navigation,
  title,
  showBack = true
) {
  useFocusEffect(
    useCallback(() => {
      const parent = navigation.getParent();

      parent?.setOptions({
        headerTitle: title,
        headerLeft:
          showBack && navigation.canGoBack()
            ? () => (
                <TouchableOpacity
                  style={{ marginLeft: 16 }}
                  onPress={() => navigation.goBack()}
                >
                  <Icon name="arrow-back" size={24} />
                </TouchableOpacity>
              )
            : null,
      });
    }, [navigation, title, showBack])
  );
}
