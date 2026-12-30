import { iniciarCampo } from "./campo";
import { conversar, iniciarChat } from "./chat";
import { iniciarFilme } from "./filme";
import { iniciarPagina } from "./pagina";

iniciarPagina();
iniciarCampo();
iniciarChat();
iniciarFilme(conversar);
