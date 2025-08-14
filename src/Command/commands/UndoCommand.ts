import { Command } from './BaseCommand';

export class UndoCommand extends Command {
    execute(): boolean {
        this.app.undo();
        return false;
    }
}
