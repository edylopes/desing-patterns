import { Command } from './Commnad';

export class SendEmailCommand implements Command {
    constructor(private email: string) {}

    execute(): void {
        console.log(`📧 Enviando email command para ${this.email}`); // receiver
    }
}

export class GenerateReportCommand implements Command {
    execute(): void {
        console.log(`📧 Gerando relatório`); // receiver
    }
}

export class BackupDatabaseCommand implements Command {
    execute(): void {
        console.log('💾 Fazendo backup do banco de dados...');
    }
}
