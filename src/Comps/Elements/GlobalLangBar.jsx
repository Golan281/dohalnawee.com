import { Flex } from "@chakra-ui/react";
import { LangSwitcher } from "./LangSwitcher";

export default function GlobalLangBar() {
  return (
    <Flex h={16} px={4} alignItems="center" pos="absolute" top="0" left="0">
      <LangSwitcher />
    </Flex>
  );
}
