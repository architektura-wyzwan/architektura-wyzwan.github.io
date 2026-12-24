import {ArticleMetadata} from "../layout/Article";
import {Paragraph} from "../components/Paragraph";
import * as React from "react";
import {Translation} from "../components/Translation";
import {Box, Stack, Typography} from "@mui/material";
import {StandardList} from "../components/StandardList";

export const aboutPage: ArticleMetadata = {
    title_pl: "Obecna edycja",
    title_en: "Current edition",
    image: "/static/MainPage/Main page_poster.jpg",
    subtitle_pl: "",
    subtitle_en: "",
    content: Content,
}

function Content() {
    return (<>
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
        <Box>
            <Translation pl={"TERMIN I MIEJSCE"} en={"DATE AND VENUE"}/>
            <StandardList>
                <Translation
                    pl={"27 czerwca 2027 – otwarcie Pawilonu Relacji w Łazienkach Królewskich w Warszawie"}
                    en={"27 June 2027 – opening of the Pavilion in the Royal Łazienki gardens in Warsaw"}/>
                <Translation
                    pl={"28–29 czerwca 2027 – obrady konferencyjne: Muzeum Łazienki Królewskie w Warszawie i Akademia Sztuk Pięknych w Warszawie"}
                    en={"28–29 June 2027 – conference proceedings: The Royal Łazienki Museum in Warsaw and The Academy of Fine Arts in Warsaw"}/>
            </StandardList>
        </Box>
        <br/>
        <Paragraph
            pl={"Europa opiera się na wspólnych fundamentach kulturowych. Nawiązywanie relacji partnerskiej, będące jednym z podstawowych pojęć komunikacji międzyludzkiej, można odnieść nie tylko do więzi między poszczególnymi ludźmi, lecz także do związków między całymi społeczeństwami. Architektura, będąca przejawem kultury narodu, opiera się na komunikacji między członkami społeczeństwa. Wynika zarówno z relacji użytkownika i miejsca, jak i - między zasobami zgromadzonymi w przeszłości a tymi współczesnymi, a także między jednostką a wspólnotą. Architektura wykracza jednak poza wymianę doświadczeń i idei pomiędzy jednostką a społeczeństwem: obejmuje także rozległe relacje międzynarodowe, które mają istotne znaczenie dla samego procesu projektowania. Projektowanie jest bowiem nieustannym budowaniem przekazu znaczeniowego przy jednoczesnym poszukiwaniu równowagi między formą a funkcją, tradycją a nowoczesnością, pamięcią a teraźniejszością. Staje się w ten sposób dialogiem, przestrzenią wyzwań i poszukiwania nowych znaczeń. Wymaga gotowości do przekraczania utrwalonych podziałów w europejskiej przestrzeni kulturowej."}
            en={"Europe is built on shared cultural foundations. The establishment of a partnership – one of the fundamental concepts of interpersonal communication – can be applied not only to the bonds between individuals, but also to the relationships between entire societies. Architecture, as a manifestation of a nation’s culture, is based on communication between members of society. It stems from both the relationship between the user and the place and the relationship between resources accumulated in the past and those of the present, as well as between the individual and the community. Architecture, however, goes beyond the exchange of experiences and ideas between the individual and society: it also encompasses extensive international relations, which are of significant importance to the design process itself. Design is, in fact, the constant construction of meaning whilst seeking a balance between form and function, tradition and modernity, memory and the present. In this way, it becomes a dialogue, a space for challenges and the search for new meanings. It requires a willingness to transcend established divisions within the European cultural landscape."}
        />
        <Paragraph
            pl={"Ideę konferencji i jej tegoroczny temat, Architektura Wyzwań − Relacje polsko-francuskie, należy odczytywać właśnie w tym kontekście. Wyzwaniem jest nie tylko odpowiedź na problemy klimatyczne, przemiany społeczne czy dostosowanie edukacji architektonicznej do zmian gospodarczych, lecz także zdolność budowania relacji między ludźmi, kulturami i dyscyplinami naukowymi."}
            en={"The concept behind the conference and this year’s theme, Architecture of Challenges – Polish-French Relations, should be understood precisely in this context. The challenge lies not only in responding to climate issues, social change, or adapting architectural education to economic shifts, but also in building relationships among people, cultures, and academic disciplines."}
        />
        <Paragraph
            pl={"Wielowiekowa tradycja polsko-francuskich relacji architektonicznych i wymiany kulturowej pokazuje, że wzajemne oddziaływanie obu krajów od dawna stanowi źródło inspiracji i twórczych poszukiwań. Przepływ idei, doświadczeń i wzorców sprzyjał rozwojowi nowych koncepcji nie tylko w architekturze, lecz także w kulturze i sztuce. Relacje te, oparte na dwustronnym dialogu, pozostają ważnym bodźcem dla kolejnych pokoleń twórców. Wzajemne oddziaływanie kultury polskiej i francuskiej, zarówno w perspektywie historycznej, jak i współczesnej, znajduje odzwierciedlenie w przenikaniu się idei projektowych, teorii architektury, podejścia do dziedzictwa kulturowego, edukacji architektonicznej oraz praktyki zawodowej. Istotnym punktem odniesienia pozostaje dorobek Eugène’a Viollet-le-Duca, Le Corbusiera, Françoise Choay, Paula Virilio i Henriego Lefebvre’a, których koncepcje wywarły znaczący wpływ na europejską refleksję nad architekturą, miastem i dziedzictwem, także w polskim i francuskim dyskursie architektonicznym."}
            en={"The centuries-old tradition of Polish-French architectural relations and cultural exchange demonstrate that the mutual influence between the two countries has long been a source of inspiration and creative exploration. The flow of ideas, experiences and models has fostered the development of new concepts not only in architecture, but also in culture and the arts. These relations, based on bilateral dialogue, remain an important stimulus for successive generations of artists. The mutual influence of Polish and French culture, both historically and in the present day, is reflected in the interplay of design ideas, architectural theory, approaches to cultural heritage, architectural education and professional practice. The body of work by Eugène Viollet-le-Duc, Le Corbusier, Françoise Choay, Paul Virilio and Henri Lefebvre remain a key point of reference; their concepts have had a significant influence on European thinking about architecture, the city and heritage, including within Polish and French architectural discourse."}
        />
        <Paragraph
            pl={"Polsko-francuskie powiązania kulturowe znajdują również odzwierciedlenie w sztuce. Roman Opałka (1931–2011), twórca cyklu liczącego do nieskończoności, spędził znaczną część życia we Francji, wnosząc do międzynarodowego dyskursu artystycznego własną refleksję nad czasem i procesem twórczym, zakorzenioną w polskim doświadczeniu kulturowym. Podobną rolę odgrywają inni polscy artyści działający we Francji. Francuscy twórcy z kolei zaznaczają swoją obecność w Polsce poprzez wystawy, instalacje, współpracę z instytucjami kultury, takimi jak Centrum Sztuki Współczesnej Zamek Ujazdowski czy Muzeum Sztuki Nowoczesnej w Warszawie, a także przez realizacje architektoniczne. Kontakty te współkształtują współczesną europejską praktykę artystyczną i architektoniczną."}
            en={"Polish-French cultural ties are also reflected in the arts. Roman Opałka (1931–2011), the creator of a series extending to infinity, spent a significant part of his life in France, contributing to the international artistic discourse his own reflections on time and the creative process, rooted in the Polish cultural experience. Other Polish artists working in France play a similar role. French artists, in turn, make their presence felt in Poland through exhibitions, installations, collaborations with cultural institutions such as the Ujazdowski Castle Centre for Contemporary Art and the Museum of Modern Art in Warsaw, and architectural projects. These connections help to shape contemporary European artistic and architectural practice."}
        />
        <Paragraph
            pl={"Polska i Francja od wieków współtworzą europejską przestrzeń kulturową. Architektura, urbanistyka i sztuka to obszary, w których te wpływy widać szczególnie wyraźnie: idee i rozwiązania przekraczają granice i przenikają do lokalnych kontekstów."}
            en={"Poland and France have been shaping the European cultural landscape together for centuries. Architecture, urban planning and art are fields in which these influences are particularly evident: ideas and solutions cross borders and permeate local contexts."}
        />
        <Paragraph
            pl={"Zapraszamy do udziału w rozważaniach nad relacjami polsko-francuskimi w trzech blokach tematycznych:"}
            en={"We invite you to join us in exploring Polish-French relations across three thematic sections:"}
        />
        <Translation
            variant="cardTitle"
            pl="1. POLSCY ARCHITEKCI WE FRANCJI – MIGRACJE I EUROPEJSKIE DZIEDZICTWO"
            en="1. POLISH ARCHITECTS IN FRANCE – MIGRATION AND EUROPEAN HERITAGE"/>
        <Paragraph
            pl={"Historia architektury europejskiej to w dużej mierze historia przemieszczających się ludzi i przenoszonych idei. Relacje polsko-francuskie są jednym z wyraźniejszych przykładów tego procesu, trwającego od czasów nowożytnych. Zwłaszcza po powstaniu listopadowym Francja oferowała polskim architektom możliwość kształcenia, pracy i działalności naukowej. Wielu z nich działało na rynku europejskim, nie tracąc przy tym kontaktu z Polską."}
            en={"The history of European architecture is, to a large extent, a history of people on the move and the exchange of ideas. Polish-French relations are one of the clearest examples of this process, which has been ongoing since the modern era. Particularly following the November Uprising, France offered Polish architects’ opportunities for education, employment and academic work. Many of them were active on the European stage, whilst maintaining contact with Poland."}
        />
        <Paragraph
            pl={"W XX wieku wspólnym językiem architektury stał się modernizm. Mimo dzielącej Europę „żelaznej kurtyny” idee Le Corbusiera, Auguste’a Perreta, Jeana Prouvégo oraz środowiska CIAM docierały do Polski poprzez publikacje, wystawy, kongresy i osobiste kontakty architektów. Polscy architekci nie tylko jednak te idee przyjmowali, lecz także współtworzyli architekturę francuską. Przykładami są dokonania Jerzego Sołtana, który w latach 1945–1949 blisko współpracował z Le Corbusierem w Paryżu i uczestniczył w ważnych powojennych projektach jego pracowni, oraz dzieła Stanisława Fiszera (Stanislas Fiszer, 1935–2025). Od 1972 roku Fiszer prowadził samodzielną działalność projektową głównie we Francji; do jego realizacji należy Centre d’accueil et de recherche des Archives nationales (CARAN) w Paryżu. Zalicza się do nich także Iwona Buczkowska, architektka polskiego pochodzenia, która od lat 70. działa zawodowo we Francji. Jej dorobek obejmuje budynki mieszkalne i edukacyjne, w tym liczne zespoły budownictwa społecznego. Dorobek tych twórców należy zarazem do architektury francuskiej i polskiej, a przez to do wspólnego dziedzictwa europejskiego."}
            en={"In the 20th century, modernism became the common language of architecture. Despite the ‘Iron Curtain’ dividing Europe, the ideas of Le Corbusier, Auguste Perret, Jean Prouvé and the CIAM circle reached Poland through publications, exhibitions, congresses and personal contacts between architects. However, Polish architects not only embraced these ideas but also contributed to the development of French architecture. Examples include the work of Jerzy Sołtan, who worked closely with Le Corbusier in Paris between 1945 and 1949 and participated in major post-war projects by his studio, and the work of Stanisław Fiszer (Stanislas Fiszer, 1935–2025). From 1972, Fiszer ran his own design practice, mainly in France; his completed projects include the Centre d’accueil et de recherche des Archives nationales (CARAN) in Paris. Among them is Iwona Buczkowska, a Polish-origin architect who has been practising professionally in France since the 1970s. Her body of work includes residential and educational buildings, as well as numerous social housing estates. The work of these architects forms both French and Polish architecture, and thus of our shared European heritage."}
        />
        <Translation
            variant="cardTitle"
            pl="2. FRANCUSCY ARCHITEKCI I ICH IDEE W POLSCE – HISTORYCZNE RELACJE I TRANSFER WZORCÓW ARCHITEKTONICZNYCH"
            en="2. FRENCH ARCHITECTS AND THEIR IDEAS IN POLAND – HISTORICAL RELATIONS AND THE TRANSFER OF ARCHITECTURAL STANDARDS"/>
        <Paragraph
            pl={"Przenoszenie wiedzy, technologii i wzorców estetycznych z Francji do Polski stanowi istotny element wielowiekowej wymiany kulturowej i architektonicznej między oboma krajami. Proces ten obejmował zarówno bezpośrednią obecność francuskich specjalistów, jak i oddziaływanie francuskiej teorii oraz praktyki architektonicznej na polską myśl o przestrzeni. Odbywał się za pośrednictwem zamówień magnackich, mecenatu dworu królewskiego oraz kontaktów artystycznych i zawodowych, rozwijanych w kolejnych epokach. Już w XVII i XVIII wieku przybywali z Francji architekci, inżynierowie, geometrzy i artyści, którzy współkształtowali polską architekturę, urbanistykę i sztukę ogrodową, włączając Rzeczpospolitą w europejski obieg form. Pierre Ricaud de Tirregaille był autorem jednego z najważniejszych planów Warszawy z 1762 roku, pierwszego dokładnego, pomiarowego planu miasta, dedykowanego Augustowi III. Przy dworze Stanisława Augusta Poniatowskiego działał m.in. Jean-Baptiste Pillement, który w latach 1765–1767 dekorował wnętrza Zamku Królewskiego i Zamku Ujazdowskiego, wprowadził elementy rokokowej ornamentyki i pejzażu. W kolejnych stuleciach, także w czasie zaborów i po II wojnie światowej, wpływ francuski przenosił się do Polski coraz częściej poprzez idee, teorię miasta i kształcenie, a nie tylko przez bezpośrednią obecność francuskich twórców."}
            en={"The transfer of knowledge, technology and aesthetic models from France to Poland constitutes a significant element of the centuries-long cultural and architectural exchange between the two countries. This process involved both the direct presence of French specialists and the influence of French architectural theory and practice on Polish thinking about space. It took place through commissions from the magnates, the patronage of the royal court, and artistic and professional contacts developed over successive eras. As early as the 17th and 18th centuries, architects, engineers, surveyors and artists arrived from France, helping to shape Polish architecture, urban planning and garden design, and integrating the Polish-Lithuanian Commonwealth into the European circulation of styles. Pierre Ricaud de Tirregaille was the author of one of the most important plans of Warsaw from 1762, the first accurate, survey-based plan of the city, dedicated to Augustus III. Among those working at the court of Stanisław August Poniatowski was Jean-Baptiste Pillement, who, between 1765 and 1767, decorated the interiors of the Royal Castle and Ujazdowski Castle, introducing elements of Rococo ornamentation and landscape design. In the centuries that followed, including during the Partitions and after the Second World War, French influence spread to Poland increasingly through ideas, urban theory and education, rather than solely through the direct presence of French artists."}
        />
        <Translation
            variant="cardTitle"
            pl="3. WSPÓŁCZESNE KIERUNKI WSPÓŁPRACY W ARCHITEKTURZE I EDUKACJI"
            en="3. CONTEMPORARY DIRECTIONS IN CO-OPERATION IN ARCHITECTURE AND EDUCATION"/>
        <Paragraph
            pl={"Wspólne dziedzictwo i długa tradycja współpracy stanowią naturalne podstawy dla nowych form partnerstwa. Dziś współpraca naukowa i projektowa jest potrzebna przy ochronie dziedzictwa, przekształcaniu miast i kształceniu architektów – nie tylko jako odpowiedź na zewnętrzne presje, lecz przede wszystkim jako świadoma kontynuacja wcześniejszych wymian. W odróżnieniu od dawnych transferów, zwykle jednokierunkowych, obecne kontakty mają charakter dialogu, w którym obie strony są jednocześnie nadawcą i odbiorcą. W centrum uwagi znajdują się programy Unii Europejskiej (w tym Nowy Europejski Bauhaus), wspólne projekty badawcze, mobilność studentów i kadry oraz nowe metody kształcenia. Szczególne miejsce zajmują polsko-francuskie partnerstwa akademickie: zespoły projektowe, warsztaty, szkoły letnie, programy podwójnych doktoratów oraz wymiana między uczelniami, instytucjami kultury i środowiskami zawodowymi. Żywa pozostaje refleksja nad przekształcaniem istniejących zasobów, od doktryny Viollet-le-Duca i myśli Françoise Choay po podejście z motta konferencji. Współpraca obejmuje również międzynarodowe konkursy i projekty."}
            en={"A shared heritage and a long tradition of cooperation provide a natural foundation for new forms of partnership. Today, academic and design cooperation is essential for heritage conservation, urban regeneration, and the training of architects – not merely as a response to external pressures, but, above all, as a conscious continuation of earlier exchanges. Unlike past transfers, which were usually one-way, current contacts take the form of a dialogue in which both sides are simultaneously senders and receivers. The focus is on European Union programmes (including the New European Bauhaus), joint research projects, student and staff mobility, and new teaching methods. Polish-French academic partnerships hold a special place: project teams, workshops, summer schools, dual PhD programmes, and exchanges between universities, cultural institutions and professional communities. Reflection on the transformation of existing resources remains a live issue, ranging from Viollet-le-Duc’s doctrine and Françoise Choay’s ideas to the approach encapsulated in the conference’s motto. The collaboration also extends to international competitions and projects."}
        />
        <Paragraph
            pl={"Dorobek francuskich architektów o światowej renomie, takich jak Dominique Perrault, Christian de Portzamparc czy Jean Nouvel, jest punktem odniesienia dla europejskiej praktyki projektowej i kształcenia architektów, a wzajemne inspiracje trwają w warunkach globalizacji, coraz częściej poprzez obieg idei, wiedzy i metod niż przez bezpośrednią obecność twórców."}
            en={"The body of work produced by world-renowned French architects such as Dominique Perrault, Christian de Portzamparc and Jean Nouvel serves as a benchmark for European design practice and architectural education, and this mutual inspiration continues in the context of globalisation, increasingly through the circulation of ideas, knowledge and methods rather than through the direct presence of the architects themselves."}
        />
        {/* Komitety Naukowy i Organizacyjny V edycji: dodać po Komunikacie 3. Listy z 2026 są w src/data/previous_editions/2026.tsx */}
    </>);
}
