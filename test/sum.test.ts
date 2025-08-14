import { SendEmailCommand } from './../src/Command/Example2/commands';
import { TaskSchedule } from './../src/Command/Example2/TaskSchedule';
import { describe, it, expect } from 'vitest';

describe('sum', () => {
    it('soma corretamente', () => {
        const sumNumberArray = (numbers: number[]) =>
            numbers.reduce((acc, number) => (acc += number), 0);

        expect(sumNumberArray([1, 2, 4])).toBe(7);
    });
});

describe('divide by two', () => {
    it('divide nums', () => {
        expect(8 / 2).toBe(4);
    });
});

describe('Should send task schedules', () => {
    it('schedules', () => {
        const task = new TaskSchedule();

        task.schedule(new SendEmailCommand('ednei@gmail.com'), 3000);
        task.run();
        expect(task.run());
    });
});
