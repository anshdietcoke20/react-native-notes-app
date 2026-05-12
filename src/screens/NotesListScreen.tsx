import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, FlatList } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { dummyNotes } from "../constants/notes"
import NotesCard from "@/components/NotesCard";
import { useState } from "react";

export default function NotesListScreen() {
const [inputValue , setInputValue] = useState("")
const [isDark , setIsDark] = useState(false)

const filteredInput  = inputValue.toLowerCase()
 const filteredArr =   dummyNotes.filter((note)=> note.title.toLowerCase().includes(filteredInput)  || note.content.toLowerCase().includes(filteredInput) )


const handleChange = (text)=>{
    setInputValue(text)
}

const toggleTheme = ()=>{
    setIsDark(!isDark)
}
    return (
        <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#222" : "#FFEEE6" }]} >
            <View >
                <View ><Text style={[styles.header, { color: isDark ? "#fff" : "#2B2B2B" }]}> My Notes</Text></View>

                <View><TextInput  style={[styles.input, { backgroundColor: isDark ? "#333" : "#FFFFFF", color: isDark ? "#fff" : "#222" }]} value={inputValue} onChangeText={  handleChange} placeholder="search your notes.." /></View>

                <Pressable onPress={toggleTheme} style={{ alignSelf: "flex-end", paddingHorizontal: 12, paddingVertical: 8, marginBottom: 12 }} >
                    <Text style={{ color: isDark ? "#fff" : "#222", fontSize: 14, fontWeight: "600" }} >
                        {isDark ? "Light Mode" : "Dark Mode"}
                    </Text>
                </Pressable>

                <View>
                    <FlatList
                        data={filteredArr}
                        renderItem={
                            ({ item }) => (
                                <NotesCard note={item} isDark={isDark} />
                            )  }
                        keyExtractor={(item) => item.id.toString()}
                    />
                </View>
            </View>
        </SafeAreaView>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFEEE6",
        paddingHorizontal: 16,
        paddingTop: 20,
    },

    header: {
        fontSize: 28,
        fontWeight: "800",
        marginBottom: 20,
        color: "#2B2B2B",
    },

    input: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginBottom: 20,
    },

    searchText: {
        fontSize: 16,
    },
});