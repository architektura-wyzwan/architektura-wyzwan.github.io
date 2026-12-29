import * as React from "react";
import {Stack, Typography} from "@mui/material";
import ImageCard from "../../components/ImageCard";
import {Translation} from "../../components/Translation";
import {Link} from "../../components/Link";
import urls from "../../Urls";
import {Paragraph} from "../../components/Paragraph";
import Layout from "../../layout/Layout";

function Text() {
    return <>
        <Typography gutterBottom variant="h3"><Translation
            pl="O KONFERENCJI"
            en="ABOUT CONFERENCE"/></Typography>
        <Stack>
            <Typography sx={{fontStyle: "italic"}}>
                <Translation
                    pl="Przekształcanie jest szansą, by zrobić więcej i lepiej z tym, co już istnieje"
                    en="Transformation is the opportunity to do more and better with what already exists."/>
            </Typography>
            <Typography variant="bolder" sx={{alignSelf: "flex-end", fontStyle: "italic"}}>
                Anne Lacaton (2021)
            </Typography>
        </Stack>
        <br/>
        <Paragraph
            pl={"Europa opiera się na wspólnych fundamentach kulturowych. Nawiązywanie relacji partnerskiej, będące jednym z podstawowych pojęć komunikacji międzyludzkiej, można odnieść nie tylko do więzi między poszczególnymi ludźmi, lecz także do związków między całymi społeczeństwami. Architektura, będąca przejawem kultury narodu, opiera się na komunikacji między członkami społeczeństwa. Wynika zarówno z relacji użytkownika i miejsca, jak i - między zasobami zgromadzonymi w przeszłości a tymi współczesnymi, a także między jednostką a wspólnotą. Architektura wykracza jednak poza wymianę doświadczeń i idei pomiędzy jednostką a społeczeństwem: obejmuje także rozległe relacje międzynarodowe, które mają istotne znaczenie dla samego procesu projektowania. Projektowanie jest bowiem nieustannym budowaniem przekazu znaczeniowego przy jednoczesnym poszukiwaniu równowagi między formą a funkcją, tradycją a nowoczesnością, pamięcią a teraźniejszością. Staje się w ten sposób dialogiem, przestrzenią wyzwań i poszukiwania nowych znaczeń. Wymaga gotowości do przekraczania utrwalonych podziałów w europejskiej przestrzeni kulturowej."}
            en={"Europe is built on shared cultural foundations. The establishment of a partnership – one of the fundamental concepts of interpersonal communication – can be applied not only to the bonds between individuals, but also to the relationships between entire societies. Architecture, as a manifestation of a nation’s culture, is based on communication between members of society. It stems from both the relationship between the user and the place and the relationship between resources accumulated in the past and those of the present, as well as between the individual and the community. Architecture, however, goes beyond the exchange of experiences and ideas between the individual and society: it also encompasses extensive international relations, which are of significant importance to the design process itself. Design is, in fact, the constant construction of meaning whilst seeking a balance between form and function, tradition and modernity, memory and the present. In this way, it becomes a dialogue, a space for challenges and the search for new meanings. It requires a willingness to transcend established divisions within the European cultural landscape."}
        />
        <Paragraph
            pl={"Ideę konferencji i jej tegoroczny temat, Architektura Wyzwań − Relacje polsko-francuskie, należy odczytywać właśnie w tym kontekście. Wyzwaniem jest nie tylko odpowiedź na problemy klimatyczne, przemiany społeczne czy dostosowanie edukacji architektonicznej do zmian gospodarczych, lecz także zdolność budowania relacji między ludźmi, kulturami i dyscyplinami naukowymi."}
            en={"The concept behind the conference and this year’s theme, Architecture of Challenges – Polish-French Relations, should be understood precisely in this context. The challenge lies not only in responding to climate issues, social change, or adapting architectural education to economic shifts, but also in building relationships among people, cultures, and academic disciplines."}
        />
        <br/>
        <Link to={urls.current_edition}>
            <Translation pl="Więcej..." en="Read more..."/>
        </Link>
    </>;
}

function Image() {
    return <ImageCard image="/static/MainPage/Fot-6.jpg" sx={{
        objectFit: "contain",
    }}/>;
}

function MainPageDescription() {
    return <Layout>
        <Stack
            spacing={3}
            sx={{
                pt: 5
        }}>
            <Text/>
            <Image/>
        </Stack>
    </Layout>;
}

export default MainPageDescription;
