import {
  View,
  ImageBackground,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Pressable,
  FlatList,
  StatusBar,
  Keyboard,
} from "react-native";
import { COLORS, FONTS, images } from "../../constants";
import { useEffect, useState } from "react";

import { Display, Seperator } from "../../util";
import { Checkbox, RadioButton } from "react-native-paper";
import { Dropdown, MultiSelect } from "react-native-element-dropdown";
import {
  Feather,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { requestImagepick } from "../../hooks/useImagePicker";
import {
  clearCategoryQuestions,
  registerRemoveImages,
  registerUpdateAddons,
  registerUpdateForms,
  registerUpdateImages,
  registerUpdateTextinputs,
  registerUpdatelinksinputs,
  registerupdateSelectedLinks,
  registerupdateamenities,
  removeSelectedAddons,
  removeSelectedLinks,
  removeSelectedamenities,
  setCategoryAnswers,
} from "../../store/actions/registerActions";
import { useDispatch, useSelector } from "react-redux";
import { FetchcategoryQuestions } from "../../store/categories/categoryQuestionslice";
import { useToast } from "react-native-toast-notifications";
import { notEmptyIsValid } from "../../validators/authValidators";
import { uploadAllImages } from "../../store/auth/auth_uploadImg";
import {
  editClearCategoryQuestions,
  editRegisterRemoveImages,
  editRegisterUpdateAmenities,
  editRegisterUpdateForms,
  editRegisterUpdateImages,
  editRegisterUpdateLinksInputs,
  editRegisterUpdateSelectedLinks,
  editRegisterUpdateTextinputs,
  editRemoveSelectedAmenities,
  editRemoveSelectedLinks,
  editSetCategoryAnswers,
  editupdateEventtypes,
} from "../../store/actions/EditListingActions/listingsActions";
import { editAllListingFormdata } from "../../helpers/editListingHelper";
import { updateListingData } from "../../store/listings/updateListings";
import EmptyStateMessage from "../Common/emptyData";

const EditListings = ({
  navigation,
  route: {
    params: { id },
  },
}) => {
  const [selectedItem, setSelectedItem] = useState();
  const [selectedAmenity, setSelectedAmenity] = useState("");
  const dispatch = useDispatch();
  const toast = useToast();

  const { eventTypes_data } = useSelector((state) => state.FetchEventTypes);
  const {
    editName,
    editcategoryName,
    editDescription,
    editprice,
    editadvanceAmount,
    editselectedImages,
    editLocation,
    editAddons,
    editlinks,
    editAmenities,
    editcategoryQuestions,
    editslotType,
    editIntervals,
    editcoordinates,
    editeventType,
  } = useSelector((state) => state.editListings);

  const initialListingFormData = useSelector((state) => state.editListings);

  const { categoryList_data } = useSelector((state) => state.CategoryList);
  const { categoryQuestions_data, categoryQuestions_loading } = useSelector(
    (state) => state.CategoryQuestions
  );
  const { fileImage, fileLoading, fileError } = useSelector(
    (state) => state.fileManager
  );
  const { updateListings_loading } = useSelector(
    (state) => state.updateListings
  );

  useEffect(() => {
    dispatch(FetchcategoryQuestions({ categoryId: editcategoryName?._id }));
  }, [editcategoryName]);

  const handleLocationpress = () => {
    navigation.navigate("Location", { route: "edit" });
  };

  const handleImagePick = () => {
    requestImagepick().then((url) => {
      if (url) {
        dispatch(editRegisterUpdateImages({ url: url }));
      }
    });
  };

  const handleInputChange = (index, key, value) => {
    dispatch(editRegisterUpdateTextinputs(index, key, value));
  };

  const handleInputFormChange = (key, value) => {
    dispatch(editRegisterUpdateForms(key, value));
  };

  const handleRegisterUpdateAddons = () => {
    const newAddon = {
      name: "",
      charge: "",
    };
    dispatch(registerUpdateAddons(newAddon));
  };

  const handleLinksInputChange = (index, key, value) => {
    dispatch(editRegisterUpdateLinksInputs(index, key, value));
  };

  const handleRegisterLinksAdd = () => {
    const newAddon = {
      title: "",
      link: "",
    };

    dispatch(editRegisterUpdateSelectedLinks(newAddon));
  };

  const handleRegisteramenities = () => {
    if (selectedAmenity !== "") {
      setSelectedAmenity("");
      dispatch(editRegisterUpdateAmenities(selectedAmenity));
    } else {
      showToast("Please enter input on amenity");
    }
  };

  const handleAnswerChange = (question, answer, type) => {
    dispatch(editSetCategoryAnswers(question, answer, type));
  };

  const canNavigate = () => {
    return (
      editcategoryQuestions.length > 0 &&
      editcategoryQuestions.every(
        (item) => item.answer && item.answer.length > 0
      )
    );
  };

  const isImageUploaded = () => {
    return editselectedImages.length > 0;
  };

  const isLocationSelected = () => {
    return editLocation !== null;
  };

  const showToast = (msg) => {
    toast.show(msg, {
      type: "danger",
      placement: "top",
    });
  };

  const handleNavigate = () => {
    let nextstep = true;

    Keyboard.dismiss();

    switch (true) {
      case !notEmptyIsValid(
        editName,
        editDescription,
        editadvanceAmount?.toString()
      ):
        showToast("Please fill the form");
        nextstep = false;
        break;

      case !isImageUploaded():
        showToast("Please upload images");
        nextstep = false;
        break;

      case !isLocationSelected():
        showToast("Please select your loaction");
        nextstep = false;
        break;

      case !canNavigate():
        showToast("Please fill Category Questions");
        nextstep = false;
        break;

      default:
        if (nextstep) {
          handleOnsubmit();
        }
    }
  };

  const onNext = async (generatedFormData) => {
    try {
      await dispatch(
        updateListingData({
          id: id,
          formData: generatedFormData,
        })
      ).unwrap();
      toast.show("Updated sucessfully", {
        type: "success",
        placement: "top",
      });
      navigation.goBack();
    } catch (rejectedValueOrSerializedError) {
      console.log(rejectedValueOrSerializedError);
      showToast(
        typeof rejectedValueOrSerializedError === "string"
          ? rejectedValueOrSerializedError
          : "Some went wrong! try again"
      );
    }
  };

  const handleOnsubmit = async () => {
    try {
      const originalPromiseResult = await dispatch(
        uploadAllImages({
          documentFiles: editselectedImages,
        })
      ).unwrap();
      const generatedFormData = editAllListingFormdata(
        initialListingFormData,
        originalPromiseResult
      );

      onNext(generatedFormData);
    } catch (rejectedValueOrSerializedError) {
      console.log(rejectedValueOrSerializedError);
      showToast(
        typeof rejectedValueOrSerializedError === "string"
          ? rejectedValueOrSerializedError
          : "Image upload error! try again"
      );
    }
  };

  const renderItems = ({ item, index }) => {
    return (
      <View style={styles.uploadBox}>
        <ImageBackground
          source={{ uri: item.url }}
          style={styles.uploadImg}
          imageStyle={{ borderRadius: 5 }}
          key={index}
        >
          <TouchableOpacity
            style={styles.closeuploadImg}
            onPress={() => dispatch(editRegisterRemoveImages(item.url))}
          >
            <Ionicons name="close-circle-sharp" size={24} color="red" />
          </TouchableOpacity>
        </ImageBackground>
      </View>
    );
  };

  const renderHeader = () => (
    <TouchableOpacity
      style={[
        styles.uploadBox,
        { alignItems: "center", justifyContent: "center" },
      ]}
      onPress={handleImagePick}
    >
      <MaterialCommunityIcons name="upload" size={34} color="#3E3E3E" />
    </TouchableOpacity>
  );

  const renderAttribute = ({ item }) => {
    switch (item.type) {
      case "input":
        const filteredItem = editcategoryQuestions.find(
          (event) => event?.question === item?.name
        );
        return (
          <View style={styles.ctgItemcont}>
            <Text style={[styles.categoryTxt, { marginBottom: 10 }]}>
              {item.name}
            </Text>
            <View style={[styles.catergoryInputCont]}>
              <TextInput
                style={[styles.placeHolderText]}
                placeholder="Type here"
                value={filteredItem?.answer?.[0]}
                onChangeText={(answer) =>
                  handleAnswerChange(item.name, answer, "input")
                }
              />
            </View>
          </View>
        );
      case "checkbox":
        return (
          <View style={styles.ctgItemcont}>
            <Text style={styles.categoryTxt}>{item.name}</Text>

            <FlatList
              data={item.options}
              renderItem={({ item: option }) => {
                const isChecked = editcategoryQuestions.some((item) =>
                  item.answer.includes(option)
                );

                return (
                  <Checkbox.Item
                    label={option}
                    labelStyle={styles.categoryButtonTxt}
                    color={COLORS.primary}
                    status={isChecked ? "checked" : "unchecked"}
                    onPress={() =>
                      handleAnswerChange(item.name, option, "checkbox")
                    }
                  />
                );
              }}
              keyExtractor={(option) => option}
            />
          </View>
        );
      case "select":
        return (
          <View style={styles.ctgItemcont}>
            <Text style={styles.categoryTxt}>{item.name}</Text>
            <FlatList
              data={item.options}
              renderItem={({ item: option }) => {
                const isChecked = editcategoryQuestions.some((item) =>
                  item.answer.includes(option)
                );

                return (
                  <RadioButton.Item
                    label={option}
                    value={option}
                    labelStyle={styles.categoryButtonTxt}
                    color={COLORS.primary}
                    status={isChecked ? "checked" : "unchecked"}
                    onPress={() =>
                      handleAnswerChange(item.name, option, "select")
                    }
                  />
                );
              }}
              keyExtractor={(option) => option}
            />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Seperator height={Display.setHeight(2)} />
        <Text style={styles.labelTxt}>Category</Text>
        <Dropdown
          style={[styles.dropdown]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={categoryList_data}
          search
          maxHeight={300}
          labelField="name"
          valueField="_id"
          placeholder={"Select item"}
          searchPlaceholder="Search..."
          value={editcategoryName}
          onChange={(item) => {
            dispatch(editRegisterUpdateForms("editcategoryName", item));
            dispatch(editClearCategoryQuestions());
          }}
        />
        <Text style={styles.labelTxt}>Name</Text>
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Mention here"
            placeholderTextColor="#A1A1A1"
            selectionColor="black"
            style={styles.placeHolderText}
            value={editName}
            onChangeText={(text) => handleInputFormChange("editName", text)}
          />
        </View>
        <Text style={styles.labelTxt}>Description</Text>
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Type Your Description ..."
            placeholderTextColor="#A1A1A1"
            selectionColor="black"
            style={styles.placeHolderText}
            value={editDescription}
            onChangeText={(text) =>
              handleInputFormChange("editDescription", text)
            }
          />
        </View>
        <Text style={styles.labelTxt}>Location</Text>
        <TouchableOpacity
          style={styles.searchContainer}
          onPress={handleLocationpress}
        >
          <TextInput
            placeholder="Use Your Location..."
            placeholderTextColor="#A1A1A1"
            editable={false}
            selectionColor="black"
            value={
              typeof editLocation === "object"
                ? editLocation?.formattedAddress
                : editLocation
            }
            style={styles.placeHolderText}
          />

          <MaterialIcons
            name="my-location"
            size={24}
            color="#656BFC"
            style={styles.locationIcon}
          />
        </TouchableOpacity>
        <Text style={styles.labelTxt}>Advance Amount</Text>
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Type your amount"
            placeholderTextColor="#A1A1A1"
            selectionColor="black"
            style={styles.placeHolderText}
            keyboardType="number-pad"
            value={editadvanceAmount?.toString()}
            onChangeText={(text) =>
              handleInputFormChange("editadvanceAmount", text)
            }
          />
        </View>
        <Text style={styles.labelTxt}>Upload Files</Text>
        <Text style={styles.filesTxt}>
          * Uploading atleast 4 files increases more views
        </Text>
        <View style={styles.uploadCont}>
          <FlatList
            data={editselectedImages}
            renderItem={renderItems}
            horizontal
            keyExtractor={(item) => item.url}
            showsHorizontalScrollIndicator={false}
            ListHeaderComponent={renderHeader}
          />
        </View>
        <Text style={styles.labelTxt}>Addons</Text>
        {editAddons.map((addon, index) => (
          <View key={index} style={styles.addonCont}>
            <TouchableOpacity
              style={{ marginLeft: "auto", paddingHorizontal: 10 }}
              activeOpacity={0.7}
              onPress={() => dispatch(removeSelectedAddons(index))}
            >
              <Feather name="minus-circle" size={20} color={COLORS.border} />
            </TouchableOpacity>
            <Text style={styles.addonsLabel}>Price</Text>
            <View style={styles.searchContainer}>
              <TextInput
                style={styles.placeHolderText}
                value={addon.charge}
                onChangeText={(text) =>
                  handleInputChange(index, "charge", text)
                }
                placeholder="Charge"
              />
            </View>

            <Text style={styles.addonsLabel}>Name</Text>

            <View style={[styles.searchContainer]}>
              <TextInput
                style={[styles.placeHolderText]}
                value={addon.name}
                onChangeText={(text) => handleInputChange(index, "name", text)}
                placeholder="Name"
              />
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleRegisterUpdateAddons}
        >
          <Text style={styles.buttonTxt}>Add</Text>
        </TouchableOpacity>
        <Text style={styles.labelTxt}>Upload Links</Text>

        {editlinks.map((item, index) => (
          <View key={index} style={styles.addonCont}>
            <TouchableOpacity
              style={{
                marginLeft: "auto",
                paddingHorizontal: 10,
                paddingVertical: 5,
              }}
              activeOpacity={0.7}
              onPress={() => dispatch(editRemoveSelectedLinks(index))}
            >
              <Feather name="minus-circle" size={20} color={COLORS.border} />
            </TouchableOpacity>

            <View style={styles.searchContainer}>
              <TextInput
                style={styles.placeHolderText}
                value={item.title}
                onChangeText={(text) =>
                  handleLinksInputChange(index, "title", text)
                }
                placeholder="Type Your Title"
              />
            </View>
            <Seperator height={Display.setHeight(1)} />
            <View style={[styles.searchContainer]}>
              <TextInput
                style={[styles.placeHolderText]}
                value={item.link}
                onChangeText={(text) =>
                  handleLinksInputChange(index, "link", text)
                }
                placeholder="Type Your Link"
                keyboardType="url"
              />
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleRegisterLinksAdd}
        >
          <Text style={styles.buttonTxt}>Add</Text>
        </TouchableOpacity>

        <Text style={styles.labelTxt}>Event Types</Text>
        <MultiSelect
          style={styles.dropdown}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          search
          data={eventTypes_data}
          labelField="name"
          valueField="_id"
          placeholder="Select Events"
          searchPlaceholder="Search..."
          value={editeventType}
          onChange={(item) => {
            dispatch(editupdateEventtypes(item));
          }}
          selectedStyle={styles.selectedStyle}
          inside={true}
        />

        <Text style={styles.labelTxt}>Amenities</Text>

        <Seperator height={Display.setHeight(1)} />

        {editAmenities.map((item, index) => (
          <View style={styles.amenitiesCont} key={index}>
            <View>
              <Text style={styles.amenitiesTxt}>{item}</Text>
            </View>
            <Pressable
              style={styles.amenitiesClose}
              onPress={() => dispatch(editRemoveSelectedAmenities(index))}
            >
              <Ionicons name="close" size={24} color="white" />
            </Pressable>
          </View>
        ))}

        <View style={[styles.searchContainer]}>
          <TextInput
            style={[styles.placeHolderText]}
            value={selectedAmenity}
            onChangeText={(text) => setSelectedAmenity(text)}
            placeholder="Type Your Amenity"
          />
        </View>

        <Seperator height={Display.setHeight(1)} />

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleRegisteramenities}
        >
          <Text style={styles.buttonTxt}>Add</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        {categoryQuestions_loading ? (
          <EmptyStateMessage onLoading={categoryQuestions_loading} />
        ) : (
          <FlatList
            scrollEnabled={false}
            data={categoryQuestions_data}
            renderItem={renderAttribute}
            keyExtractor={(item) => item._id}
          />
        )}

        <Seperator height={Display.setHeight(3)} />

        <TouchableOpacity
          style={styles.LoginButtonCont}
          activeOpacity={0.7}
          onPress={handleNavigate}
          disabled={fileLoading || updateListings_loading}
        >
          <Text style={styles.LoginButton}>Next</Text>
          {(fileLoading || updateListings_loading) && (
            <ActivityIndicator size="small" color="white" />
          )}
        </TouchableOpacity>

        <Seperator height={Display.setHeight(1)} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  subContainer: {
    alignItems: "center",
  },
  ellipseImg: {
    width: "100%",
    height: Display.setHeight(25),
  },
  headingTxt: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 24,
    textAlign: "center",
    lineHeight: 28,
  },
  headingTxt2: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 24,
    color: COLORS.primary,
    lineHeight: 28,

    textAlign: "center",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    marginTop: 3,
    borderColor: "#A1A1A1",
    paddingVertical: 10,
    marginHorizontal: 20,
    borderRadius: 5,
    alignItems: "center",
    backgroundColor: "white",
  },
  placeHolderText: {
    flex: 1,
    fontFamily: FONTS.Poppins_400Regular,
    fontSize: 14,
    paddingHorizontal: 10,
  },
  labelTxt: {
    marginTop: 20,

    marginHorizontal: 20,
    fontSize: 17,
    fontFamily: FONTS.Poppins_500Medium,
  },
  //
  dropdown: {
    marginTop: 5,
    paddingVertical: 5,
    marginHorizontal: 15,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 15,
  },
  icon: {
    marginRight: 5,
  },

  label: {
    position: "absolute",
    backgroundColor: "white",
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },
  placeholderStyle: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },
  selectedTextStyle: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },
  locationIcon: {
    paddingHorizontal: 10,
  },
  filesTxt: {
    marginHorizontal: 20,
    marginVertical: 5,
    fontFamily: FONTS.Poppins_400Regular,
  },
  uploadCont: {
    marginHorizontal: 10,
    marginVertical: 10,
    flexDirection: "row",
  },
  uploadBox: {
    width: 150,
    height: 150,
    marginHorizontal: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: COLORS.border,
  },
  uploadImg: { width: "100%", height: "100%" },

  closeuploadImg: {
    marginLeft: "auto",
    paddingHorizontal: 10,
  },
  addButton: {
    marginHorizontal: 15,
    marginVertical: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignSelf: "flex-start",
    backgroundColor: COLORS.primary,
  },
  buttonTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 17,
  },
  addonCont: {
    marginHorizontal: 15,
    marginVertical: 10,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#EBEBEB",
  },
  addonsLabel: {
    fontFamily: FONTS.Poppins_400Regular,
    marginHorizontal: 20,
    paddingTop: 10,
  },
  amenitiesCont: {
    flexDirection: "row",
    marginHorizontal: 15,
    marginVertical: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 42,
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: COLORS.primary,
  },
  amenitiesTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_400Regular,
  },
  amenitiesClose: {
    paddingStart: 20,
    marginLeft: "auto",
  },
  divider: {
    marginVertical: 20,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: COLORS.border,
  },
  LoginButtonCont: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    marginHorizontal: 20,
    borderRadius: 10,
    flexDirection: "row-reverse",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  LoginButton: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 17,
    color: "white",
    textAlign: "center",
  },

  ctgItemcont: {
    marginHorizontal: 20,
    marginVertical: 5,
  },
  categoryTxt: {
    fontSize: 17,
    fontFamily: FONTS.Poppins_500Medium,
  },

  categoryButtonTxt: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },
  catergoryInputCont: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    marginTop: 3,
    borderColor: "#A1A1A1",
    paddingVertical: 10,
    marginVertical: 15,
    borderRadius: 5,
    alignItems: "center",
    backgroundColor: "white",
  },
  selectedStyle: {
    borderRadius: 6,
  },
});

export default EditListings;
