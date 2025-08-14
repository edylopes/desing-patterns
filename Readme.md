
# Conceitos

## Command Pattern

Frequentemente utilizado para encapsular solicitações como objetos, permitindo parametrizar métodos com diferentes comandos, enfileirar solicitações ou fazer o "undo" (desfazer ações).


### Diferenças entre Command e Strategy

**Diferença Principal**

**Command**	
<br>
Encapsular uma `ação()`, que pode ser executada, desfeita, enfileirada ou logada.	<br>
**Strategy:**	<br>
 Encapsular um `algoritmo`, que pode ser trocado dinamicamente conforme a necessidade.


 | Aspecto                   | Command                              | Strategy                                                    |
 | ------------------------- | ------------------------------------ | ----------------------------------------------------------- |
 | **Foco**                  | Executar ações (com ou sem undo)     | Trocar o algoritmo em tempo de execução                     |
 | **Interface típica**      | `execute()`                          | `calculate()`, `sort()`, etc.                               |
 | **Uso comum**             | Menus, botões, fila de tarefas, undo | Cálculo de impostos, ordenação                              |
 | **Exemplo do mundo real** | Um botão "Copiar" que executa algo   | Um app de frete com estratégias: frete rápido, econômico... |
 | **Suporte a undo**        | Sim (com `undo()` ou `history`)      | Não costuma                                                 |


 #### No Command Pattern clássico: 

| Papel        | Função                                                                      |
| ------------ | --------------------------------------------------------------------------- |
| **Invoker**  | Recebe o comando e **aciona sua execução** (`command.Execute()/handler()`). |
| **Command**  | Define a operação a ser executada, delega ao **Receiver**.                  |
| **Receiver** | Contém a **lógica real** (ex: `Editor`, `EmailService`).                    |
| **Client**   | Cria o comando e o passa ao invoker.                                        |
