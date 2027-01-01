import { MediaItem } from "../Elements/MediaItem";
import {
  Divider,
  Container,
} from "@chakra-ui/react";
import { LangContext } from "../../Contexts/LangContext";
import { Fragment, useContext } from "react";
import { Helmet } from "react-helmet-async";
import { ItemBox } from "../Elements/ItemBox";
import a_main_prof_mooli from "../../img/a_main_prof_mooli.jpg";
import b_new_profile from "../../img/b_new_profile.jpg";
import b_nawee_produces from "../../img/b_nawee_produces.jpg";
import c_gayageum_mooli from "../../img/c_gayageum_mooli.jpg";
import d_rosetta_stone from "../../img/d_rosetta_stone.jpg";
import e_nawee_tour_guide from "../../img/e_nawee_tour_guide.jpg";
import f_nawee_working from "../../img/f_nawee_working.jpg";

const sections = [
  { key: "aboutMe", img: a_main_prof_mooli },
  { key: "background", img: b_new_profile },
  { key: "education", img: b_nawee_produces },
  { key: "hobbies", img: c_gayageum_mooli },
  { key: "translationWork", img: d_rosetta_stone },
  { key: "tourGuideWork", img: e_nawee_tour_guide },
  { key: "conclusion", img: f_nawee_working },
];

export const About = () => {
  const { currentLang } = useContext(LangContext);
  const { aboutContent } = currentLang;
  return (
    <Container maxW={"7xl"} p="12">
      <Helmet prioritizeSeoTags>
        <title>
          Nave Klil Hahoresh | Intro | מי אני |
          소개
        </title>
        <meta
          name="description"
          content="באיזה כובע ניפגש הפעם? עמוד הבית של נָאוֶה כליל החורש (나위): מוסיקאית ומוסיקולוגית, מורת דרך, מתרגמת, מומחית לתרבות ומוסיקה קוריאנית מסורתית, מפיקת אירועים ועוד קצת.. "
        />
        <meta itemprop="image" content={a_main_prof_mooli} />
        <meta itemprop="og:image" content={a_main_prof_mooli} />
        <meta itemprop="twitter:image" content={a_main_prof_mooli} />
      </Helmet>
    {sections.map(({ key, img }, i) => (
      <Fragment key={key}>
        {i > 1 && <Divider marginTop="12" />}
        <ItemBox content={{ imgUrl: img, header: aboutContent[key] }} />
      </Fragment>
    ))}
    <MediaItem>
        <div>
            <h2>
              {aboutContent.myMission}
            </h2>
        </div>
      </MediaItem>
  </Container>
    );
};
