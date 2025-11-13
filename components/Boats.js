import React from 'react';
import {View, Text,Image} from 'react-native';


const Boats = ({Boat,BoatName,Description}) => {
    return (
        <View>
            <Image source = {Boat}></Image>
            <Text>
                {BoatName}{Description}
            </Text>
        </View>
    )
};

export default Boats;