import { iniciarCampo } from "./campo";
import { conversar, iniciarChat } from "./chat";
import { iniciarEmpresas } from "./empresas";
import { iniciarFilme } from "./filme";
import { iniciarMenu } from "./menu";
import { iniciarPagina } from "./pagina";

iniciarPagina();
iniciarMenu();
iniciarCampo();
iniciarEmpresas();
iniciarChat();
iniciarFilme(conversar);
