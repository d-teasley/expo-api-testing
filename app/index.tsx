import { useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Track = {
  strTrack: string;
  strAlbum: string;
  strArtist: string;
  strTrackThumb?: string;
};

export default function HomeScreen() {
  const [song, setSong] = useState<Track | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({ title: "Lana Del Rey Discography" });
  }, []);

  const getRandomSong = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        "https://www.theaudiodb.com/api/v1/json/2/track-top10.php?s=Lana+Del+Rey",
      );

      if (!response.ok) {
        throw new Error("Failed to fetch tracks");
      }

      const json = await response.json();

      if (!json.track || json.track.length === 0) {
        throw new Error("No top tracks found for Lana Del Rey.");
      }

      const randomTrack =
        json.track[Math.floor(Math.random() * json.track.length)];

      setSong(randomTrack);
    } catch (err: any) {
      setError(err.message);
      setSong(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Click below for a random Lana Del Rey song!
      </Text>

      <TouchableOpacity style={styles.button} onPress={getRandomSong}>
        <Text style={styles.buttonText}>Go!</Text>
      </TouchableOpacity>

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text>Loading...</Text>
        </View>
      )}

      {error && <Text style={styles.error}>Error: {error}</Text>}

      {song && !loading && (
        <View style={styles.card}>
          {song.strTrackThumb && (
            <Image
              source={{ uri: song.strTrackThumb }}
              style={styles.image}
              resizeMode="cover"
            />
          )}
          <Text style={styles.song}>{song.strTrack}</Text>
          <Text style={styles.info}>Album: {song.strAlbum}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 80,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
  card: {
    marginTop: 20,
    padding: 20,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  song: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
  },
  info: {
    marginTop: 5,
    fontSize: 16,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
  },
  center: {
    marginTop: 20,
    alignItems: "center",
  },
  error: {
    color: "red",
    marginTop: 10,
    textAlign: "center",
  },
});
