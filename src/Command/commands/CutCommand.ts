import { Command } from './BaseCommand';

export class CutCommand extends Command {
    execute(): boolean {
        this.saveBackup();
        this.app.clipboard = this.editor.getSelection();
        this.editor.deleteSelection();
        return true;
    }
}
