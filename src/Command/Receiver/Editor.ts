// A classe do editor tem verdadeiras operações de edição de
// texto. Ela faz o papel de destinatária (Receiver): todos os comandos
// acabam delegando a execução para os métodos do editor.

export class Editor {
    text: string = '';
    selectionStart: number = 0;
    selectionLength: number = 0;

    //copy text
    getSelection(): string {
        return this.text.substring(
            this.selectionStart,
            this.selectionStart + this.selectionLength
        );
    }

    //cut text
    deleteSelection(): void {
        this.text =
            this.text.substring(0, this.selectionStart) +
            this.text.substring(this.selectionStart + this.selectionLength);
    }
    
    //paste text
    replaceSelection(newText: string): void {
        this.deleteSelection();
        this.text =
            this.text.substring(0, this.selectionStart) +
            newText +
            this.text.substring(this.selectionStart);
    }
}
