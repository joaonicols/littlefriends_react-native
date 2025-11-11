import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";

import Categorias from "./components/Categorias"
import MenuPrincipal from "./components/MenuPrincipal";
import DrawerNav from "./navegacao/DrawerNav";
import Cadastrar from "./components/Cadastrar";
// import StackNav from '../src/navegacao/StackNav'

export default props => {
    return (
        <SafeAreaView style={styles.container}>
            <NavigationContainer>
                {/* <StackNav /> */}
                {/* <DrawerNav /> */}
                {/* <Categorias /> */}
                {/* <MenuPrincipal /> */}
                <Cadastrar />
            </NavigationContainer>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})