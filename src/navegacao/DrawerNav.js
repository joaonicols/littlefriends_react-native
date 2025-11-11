import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";


import Splash from "../components/Splash"
import Login from "../components/Login"
import Home from "../components/Home";
import CustomDrawer from "../view/CustomDrawer";
import Cadastrar from "../components/Cadastrar";
// import Categorias from "../components/Categorias";
// import Details from "../components/Details";
// import Explorer from "../components/Explorer";




const Drawer = createDrawerNavigator()

export default props => {
    return (
        <Drawer.Navigator drawerContent={(props) => <CustomDrawer {...props} />}
            screenOptions={{
                headerShown: true,
                headerStyle: {
                    backgroundColor: "tranparent",
                    elevation: 0,
                    shadowOpacity: 0,
                },
                headerTitle: "",
            }}
        >
            <Drawer.Screen name="Splash" component={Splash} />
            <Drawer.Screen name="Cadastro" component={Cadastrar} />
            <Drawer.Screen name="Login" component={Login} />
            <Drawer.Screen name="Home" component={Home} />
        </Drawer.Navigator>
    )
}