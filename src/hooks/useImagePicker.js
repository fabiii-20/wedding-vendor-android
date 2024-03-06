import * as ImagePicker from "expo-image-picker";
import { Alert } from "react-native";
import * as ImageManipulator from "expo-image-manipulator";

const width = 720;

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
      const resizedImage = await resizeImage(result.assets[0].uri, width);
      return resizedImage;
    }
  }
};

const resizeImage = async (uri, width, height) => {
  const resizedImage = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width, height } }],
    { compress: 1, format: ImageManipulator.SaveFormat.JPEG }
  );

  return resizedImage.uri;
};
