import { Command } from './BaseCommand';

export class CopyCommand extends Command {
    execute(): boolean {
        this.app.clipboard = this.editor.getSelection();
        return false;
    }
}
