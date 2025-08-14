import { Application } from '../Invoker/Application';
import { Editor } from '../Receiver/Editor';


export abstract class Command {
    protected app: Application;
    protected editor: Editor;
    private backup: string = '';

    constructor(app: Application, editor: Editor) {
        this.app = app;
        this.editor = editor;
    }

    saveBackup() {
        this.backup = this.editor.text;
    }

    undo() {
        this.editor.text = this.backup;
    }
   
    abstract execute(): boolean;
}
