import { Button, Grid } from "@chakra-ui/react";
import { LangContext } from "../../Contexts/LangContext";
import { useContext } from "react";

const languages = [
  { code: "he", label: "HE", name: "עברית" },
  { code: "en", label: "EN", name: "English" },
  { code: "ko", label: "KR", name: "한국어" },
];

export const LangSwitcher = () => {
  const { setLang } = useContext(LangContext);
  return (
    <Grid templateColumns="repeat(3, 60px)" gap={2} dir="ltr">
      {languages.map(({ code, label, name }) => (
        <Button
          key={code}
          onClick={() => setLang(code)}
          aria-label={`${label} ${name}`}
          bg="#19132F"
          color="#ECEDED"
          size="md"
          fontSize={18}
          fontWeight="regular"
          _hover={{ color: "#E25E98" }}
        >
          {label}
        </Button>
      ))}
    </Grid>
  );
};
