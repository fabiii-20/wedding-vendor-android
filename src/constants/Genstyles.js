import { StyleSheet } from "react-native";
import { Display } from "../util";

const Paginationstyles = StyleSheet.create({
  stepIndicator: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "center",
  },
  stepCont: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  step: {
    width: 10,
    height: 10,
    borderRadius: 10 / 2,
    borderWidth: 1.5,
    borderColor: "#2AD96E",
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  activeStep: {
    borderWidth: 1.5,
    borderColor: "#2AD96E",
    backgroundColor: "white",
  },
  completedStep: {
    backgroundColor: "#00AF44",
  },
  defaultText: {
    color: "#666666",
  },
  textColor: {
    color: "#666cff",
  },
  completedTextcolor: {
    color: "white",
  },
  lineNumber: {
    paddingHorizontal: 15,
    paddingVertical: 0.8,
    backgroundColor: "#2AD96E",
  },
});

export default Paginationstyles;
