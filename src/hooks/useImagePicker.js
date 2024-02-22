import * as ImagePicker from "expo-image-picker";
import { Alert } from "react-native";

const getPermission = async () => {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (status !== "granted") {
    Alert.alert(
      "Permission denied!",
      "You need to grant permission to access the gallery."
    );
    return false;
  }
  return true;
};

export const requestImagepick = async () => {
  const hasPermission = await getPermission();

  if (hasPermission) {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      return result.assets[0].uri;
    }
  }
};
