import {ArticleMetadata} from "../layout/Article";
import {Paragraph} from "../components/Paragraph";

export const agendaWorkInProgressPage: ArticleMetadata = {
    title_pl: "Program",
    title_en: "Agenda",
    content: Content,
}

function Content() {
    return <Paragraph pl={"Program V Międzynarodowej Konferencji Naukowej pt. ARCHITEKTURA WYZWAŃ – RELACJE POLSKO-FRANCUSKIE zostanie ogłoszony 28 maja 2027."} en={"The programme of the 5th International Scientific Conference ARCHITECTURE OF CHALLENGES – POLISH-FRENCH RELATIONS will be announced on 28 May 2027."}/>
}
