import { createStyles } from "@/styles/dropdownStyles";
import { useTheme } from "@/theme/useTheme";
import { ProfileOption } from "@/utils/interfaces";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Separator from "./separator";

interface Props {
  items: ProfileOption[];
  selectedId: ProfileOption | null;
  onSelect: (item: ProfileOption) => void;
  label?: string;
}

export default function CustomDropdown({
  items,
  selectedId,
  onSelect,
  label,
}: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets), [colors, insets]);

  const [visible, setVisible] = useState(false);

  const selectedItem = items.find(
    (item) => item.community_id === selectedId?.community_id
  );

  const handleSelect = (item: ProfileOption) => {
    onSelect(item);
    setVisible(false);
  };

  return (
    <View style={styles.item}>
      <TouchableOpacity style={styles.button} onPress={() => setVisible(true)}>
        {selectedItem?.avatar && (
          <Image
            source={{
              uri: `data:${selectedItem.avatar_mime};base64,${selectedItem.avatar}`,
            }}
            style={styles.smallAvatar}
          />
        )}
        <Text style={styles.text}>
          {selectedItem ? selectedItem.name : "Selecionar Perfil..."}
        </Text>
        <Text style={styles.text}>+</Text>
      </TouchableOpacity>

      <Modal visible={visible} transparent>
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={items}
              ItemSeparatorComponent={() => <Separator />}
              renderItem={({ item }) => {
                const isCommunity =
                  item.community_id === null && item.community_id !== null;

                return (
                  <TouchableOpacity
                    style={styles.modalItem}
                    onPress={() => handleSelect(item)}
                  >
                    <Image
                      source={{
                        uri: `data:${item.avatar_mime};base64,${item.avatar}`,
                      }}
                      style={styles.smallAvatar}
                    />
                    <View>
                      <Text style={styles.text}>{item.name}</Text>
                      {isCommunity && (
                        <Text style={{ color: colors.text, fontSize: 10 }}>
                          Comunidade
                        </Text>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
