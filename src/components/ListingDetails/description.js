import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  ImageBackground,
  ScrollView,
} from "react-native";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import YoutubePlayer from "react-native-youtube-iframe";

const Description = () => {
  const { ListingDetails_data, ListingDetails_loading, ListingDetails_error } =
    useSelector((state) => state.ListingDetails);

  console.log(ListingDetails_data?.BlockedDates);

  function extractYouTubeVideoId(url) {
    const youtubeRegex =
      /(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;

    // Extract the video ID using the regular expression
    const match = url.match(youtubeRegex);

    // Return the video ID or null if not found
    return match ? match[1] : null;
  }

  const renderItem = ({ item, index }) => {
    return (
      <View style={styles.questionsCont}>
        <Text style={styles.questionsTxt}>{item?.question}?</Text>
        <FlatList
          horizontal
          data={item?.answer}
          renderItem={({ item, index }) => (
            <View style={{ marginEnd: 10 }}>
              <Text style={styles.answerTxt}>{item}</Text>
            </View>
          )}
        />
      </View>
    );
  };

  const renderSlots = ({ item, index }) => {
    return (
      <View style={styles.slotCont}>
        <FlatList
          horizontal
          data={item?.day}
          renderItem={({ item: day, index }) => (
            <Text style={styles.dayTxt}>{day}</Text>
          )}
        />

        <FlatList
          horizontal
          data={item?.intervals}
          renderItem={({ item: intervals, index }) => (
            <Text
              style={styles.dayTxt}
            >{`${intervals?.start} - ${intervals?.end}`}</Text>
          )}
        />
      </View>
    );
  };

  const renderAmenties = ({ item, index }) => {
    return (
      <View
        style={[styles.slotCont, { paddingHorizontal: 20, borderRadius: 20 }]}
      >
        <Text style={styles.dayTxt}>{item}</Text>
      </View>
    );
  };

  const renderDates = ({ item, index }) => {
    return (
      <FlatList
        data={item?.removedDates}
        keyExtractor={item.date}
        renderItem={({ item, index }) => (
          <View
            style={[
              styles.slotCont,
              { paddingHorizontal: 20, borderRadius: 20 },
            ]}
          >
            <Text style={styles.dayTxt}>{item.date}</Text>
          </View>
        )}
      />
    );
  };

  return (
    <ScrollView
      nestedScrollEnabled={true}
      showsVerticalScrollIndicator={false}
      style={styles.container}
    >
      <View style={styles.subCont}>
        <Text style={styles.desciptionTxt}>
          {ListingDetails_data?.description}
        </Text>
      </View>
      <FlatList
        scrollEnabled={false}
        data={ListingDetails_data?.categoryQusetions}
        renderItem={renderItem}
        keyExtractor={(item) => item.question}
      />
      <View style={styles.divider} />

      <FlatList
        horizontal
        data={ListingDetails_data?.videos}
        keyExtractor={(item) => item}
        renderItem={({ item, index }) => (
          <View style={styles.youtubeCont}>
            <YoutubePlayer
              height={111}
              width={210}
              play={false}
              videoId={extractYouTubeVideoId(item?.link)}
            />
            <Text style={styles.youtubeTxt}>{item?.title}</Text>
          </View>
        )}
      />
      <View style={styles.divider} />
      <View style={styles.catergoryCont}>
        <Text style={styles.catgTitleTxt}>Payments:</Text>
        <View style={styles.catgSubCont}>
          <Text style={styles.catgSubTxt}>
            Amount :{" "}
            <Text style={styles.catgsubHighTxt}>
              ₹{ListingDetails_data?.price}
            </Text>
          </Text>
        </View>
        <View style={styles.catgSubCont}>
          <Text style={styles.catgSubTxt}>
            Advance Amount :{" "}
            <Text style={styles.catgsubHighTxt}>
              ₹{ListingDetails_data?.advanceAmount}
            </Text>
          </Text>
        </View>
      </View>
      <View style={styles.catergoryCont}>
        <Text style={styles.catgTitleTxt}>Slots:</Text>

        <FlatList
          horizontal
          data={ListingDetails_data?.daysWithIntervals}
          renderItem={renderSlots}
        />
      </View>

      <View style={styles.catergoryCont}>
        <Text style={styles.catgTitleTxt}>Amenities:</Text>

        <FlatList
          horizontal
          data={ListingDetails_data?.amentiesNames}
          renderItem={renderAmenties}
        />
      </View>

      {/* <View style={styles.catergoryCont}>
        <Text style={styles.catgTitleTxt}>Blocked Dates:</Text>

        <FlatList
          horizontal
          data={ListingDetails_data?.BlockedDates}
          renderItem={renderDates}
        />
      </View> */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  subCont: {
    marginTop: 20,
    marginBottom: 10,
    marginHorizontal: 20,
  },
  desciptionTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 14,
    lineHeight: 21,
    color: "#4F595B",
  },
  questionsCont: {
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#EBEBEB",
  },
  questionsTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 15,
  },
  answerTxt: {
    fontFamily: FONTS.Poppins_400Regular,
    color: "#4F595B",
  },
  divider: {
    marginVertical: 20,
    borderBottomWidth: 1,
    borderColor: "#B6B6B6",
    borderStyle: "dashed",
  },
  youtubeCont: {
    marginHorizontal: 20,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#EBEBEB",
    alignItems: "center",
  },
  youtubeTxt: {
    fontSize: 12,
    paddingVertical: 10,
    fontFamily: FONTS.Poppins_500Medium,
  },
  catergoryCont: {
    marginHorizontal: 20,
    marginVertical: 10,
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderColor: "#EBEBEB",
    borderRadius: 5,
  },
  catgTitleTxt: {
    fontSize: 16,
    marginBottom: 5,
    fontFamily: FONTS.Poppins_600SemiBold,
  },
  catgSubCont: {
    marginHorizontal: 10,
    marginVertical: 6,
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderColor: "#EBEBEB",
    borderRadius: 5,
  },
  catgSubTxt: {
    fontFamily: FONTS.Poppins_500Medium,
  },
  catgsubHighTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    color: COLORS.primary,
  },
  slotCont: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginVertical: 5,
    backgroundColor: COLORS.primary,
    alignSelf: "flex-start",
    alignItems: "center",
    borderRadius: 5,
    marginEnd: 10,
  },
  dayTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_500Medium,
  },
});

export default Description;
