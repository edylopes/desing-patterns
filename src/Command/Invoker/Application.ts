import { Editor } from '../Receiver/Editor';
import { Command } from '../commands/BaseCommand';
import { CommandHistory } from '../CommandHistory';

// A classe da aplicação define as relações de objeto. Ela age
// como uma remetente (Invoker): quando alguma coisa precisa ser feita,
// ela cria um objeto comando e executa ele.

export class Application {
    editors: Editor[] = [];
    activeEditor!: Editor;
    clipboard: string = '';
    private history = new CommandHistory();

    executeCommand(command: Command): void {
        if (command.execute()) {
            this.history.push(command);
        }
    }

    undo(): void {
        const command = this.history.pop();
        if (command) {
            command.undo();
        }
    }

    createUI() {
        throw new Error('Método não implementado');
    }
}
