import React from "react";
import { StyleSheet, View, Text, ScrollView, Image } from "react-native";


const Boats = ({ Boat, BoatName, Description }) => {
    return (
        <View style={styles.card}>
            <Image source={Boat} style={styles.image} />

            <Text style={styles.title}>{BoatName}</Text>

            <Text style={styles.description}>{Description}</Text>
        </View>
    );
};


const AllBoats = () => {
    return (
        <ScrollView style={styles.parent}>
            <Text style={styles.header}>GetABoat - Sale</Text>

            <View style={styles.listContainer}>
                <Boats
                    Boat={require("./img/bayliner.jpg")}
                    BoatName="Bayliner 175 Bowrider"
                    Description="Its outboard power gives you increased cockpit space and quiet, fuel-efficient performance."
                />

                <Boats
                    Boat={require("./img/sea_ray.jpg")}
                    BoatName="Sea Ray 500 Sundancer"
                    Description="Contoured lines and dramatic styling reveal a refined and powerful presence."
                />

                <Boats
                    Boat={require("./img/four_winns.jpg")}
                    BoatName="Four Winns Horizon 180"
                    Description="A sporty look and refined details truly set the Horizon 180 above all others."
                />

                <Boats
                    Boat={require("./img/flipper.jpg")}
                    BoatName="Flipper 640 ST"
                    Description="A modern take on the classic hardtop, perfect for family picnics."
                />

                <Boats
                    Boat={require("./img/princess.jpg")}
                    BoatName="Princess V48"
                    Description="High-end open design with a full-length cockpit and optional sunroof."
                />

                <Boats
                    Boat={require("./img/fairline.jpg")}
                    BoatName="Fairline Targa 47"
                    Description="Large sun bed aft and a beautifully styled spacious cockpit."
                />
            </View>
        </ScrollView>
    );
};


const styles = StyleSheet.create({
    parent: {
        flex: 1,
        backgroundColor: "whitesmoke",
        paddingTop: 30,
    },

    header: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
        color: "#145A32",
    },

    listContainer: {
        width: "100%",
        alignItems: "center",
    },


    card: {
        width: "90%",
        backgroundColor: "#E8FFF3",
        padding: 15,
        marginBottom: 25,

        borderWidth: 3,
        borderColor: "#2ECC71",
        borderRadius: 14,

        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 5,
    },

    image: {
        width: "100%",
        height: 180,
        borderRadius: 10,
        marginBottom: 12,

        borderWidth: 2,
        borderColor: "#2ECC71",
    },

    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#145A32",
        marginBottom: 6,
    },

    description: {
        fontSize: 14,
        color: "#1E5631",
        lineHeight: 20,
    },
});

export default AllBoats;
