import { Application } from './Command/Invoker/Application';
import { Car, CarBuilder, Director } from './Builder/Car';
import {
    CutCommand,
    PasteCommand,
    UndoCommand,
} from './Command/commands/index';
import { TaskSchedule } from './Command/Example2/TaskSchedule';

import {
    SendEmailCommand,
    GenerateReportCommand,
    BackupDatabaseCommand,
} from './Command/Example2/commands';


import { Editor } from './Command/Receiver/Editor';


//EDITOR
const editor = new Editor();
editor.text = 'Hello World!';
editor.selectionStart = 6;
editor.selectionLength = 5;


const app = new Application();

app.activeEditor = editor;

// console.log('Texto original:', editor.text);

app.executeCommand(new CutCommand(app, editor));
// console.log('Após cortar:', editor.text);

app.executeCommand(new PasteCommand(app, editor));
// console.log('Após colar:', editor.text);

app.executeCommand(new UndoCommand(app, editor));
// console.log('Desfazer colar:', editor.text);

// app.executeCommand(new UndoCommand(app, editor));
app.undo();
// console.log('Desfazer cortar:', editor.text);

//
const task = new TaskSchedule();

/* task.schedule(new SendEmailCommand('ednei@lopes.com.br'), 1000);
task.schedule(new GenerateReportCommand(), 2000);
task.schedule(new BackupDatabaseCommand(), 3000); */

console.log('⌛ Aguardando execução das tarefas...');

task.run();

//Builder Pattern Example

var carBuilder = new CarBuilder();

{
    carBuilder
      .setModel('Fusca')
      .setColor('Azul')
      .setYear(1980)
      .build();

    console.log(carBuilder);
}

var director = new Director();

var carlambo = director.CreateFerrari(new CarBuilder());

console.log(carlambo);
