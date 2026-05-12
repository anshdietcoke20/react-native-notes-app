import { Text, Pressable, StyleSheet, View } from 'react-native'
import React from 'react'

const NotesCard = ({ note, isDark }) => {
  const { content, title, date } = note

  return (
    <Pressable style={[styles.noteCard, { backgroundColor: isDark ? "#333" : "#FFFFFF" }]}>
      <Text style={[styles.noteTitle, { color: isDark ? "#fff" : "#222222" }]}>
        {title}
      </Text>

      <Text style={[styles.notePreview, { color: isDark ? "#ccc" : "#666666" }]}>
        {content}
      </Text>

      <Text style={[styles.noteDate, { color: isDark ? "#aaa" : "#999999" }]}>
        {date}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  noteCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  noteTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
    color: "#222222",
  },

  notePreview: {
    fontSize: 14,
    color: "#666666",
    lineHeight: 20,
    marginBottom: 10,
  },

  noteDate: {
    fontSize: 12,
    color: "#999999",
  },
})

export default NotesCard