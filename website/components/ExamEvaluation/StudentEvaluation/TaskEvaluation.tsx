import { mdiPrinter, mdiPrinterOff } from '@mdi/js';
import Button from '@tdev-components/shared/Button';
import { evaluatedItems, ExamTask } from '@tdev-models/ExamEvaluation/Exam';
import { UNIT_PROPS } from '@tdev-models/ExamEvaluation/pagination';
import PrintSettings from '@tdev-models/ExamEvaluation/PrintSettings';
import clsx from 'clsx';
import { observer } from 'mobx-react-lite';
import Placeholder from '../Placeholder';
import styles from '../styles.module.scss';
import Row from './Row';

interface Props {
    task: ExamTask;
    studentId: string;
    teacherId: string;
    taskIdx: number;
    printSettings: PrintSettings;
}

interface HeaderProps {
    task: ExamTask;
    isCollapsed: boolean;
    onToggle: () => void;
}

const TaskHeader = ({ task, isCollapsed, onToggle }: HeaderProps) => (
    <div className={clsx(styles.taskHeader)}>
        <h3>{task.title}</h3>
        <Button
            icon={isCollapsed ? mdiPrinterOff : mdiPrinter}
            title={
                isCollapsed
                    ? 'Abgaben dieser Aufgabe drucken (gilt für alle Schüler:innen)'
                    : 'Abgaben dieser Aufgabe nicht drucken (gilt für alle Schüler:innen)'
            }
            color={isCollapsed ? 'secondary' : 'primary'}
            className={clsx(styles.printToggle)}
            onClick={onToggle}
            size={0.8}
        />
    </div>
);

const GradingBox = () => (
    <div className={clsx(styles.gradingBox)}>
        <span>Punkte:</span>
        <span className={clsx(styles.gradingLine)} />
        <span>Kommentar:</span>
        <span className={clsx(styles.commentArea)} />
    </div>
);

/**
 * Eine Aufgabe: Titel und erste Zeile bilden eine Einheit (kein Seitenumbruch direkt nach dem Titel),
 * die weiteren Zeilen sind je eine eigene, nicht umbrechbare Einheit.
 */
const TaskEvaluation = observer(({ task, studentId, teacherId, taskIdx, printSettings }: Props) => {
    // ausgeblendet: nur Titel, Punkte und Kommentar drucken
    const isCollapsed = printSettings.isCollapsed(taskIdx);
    const header = (
        <TaskHeader task={task} isCollapsed={isCollapsed} onToggle={() => printSettings.toggle(taskIdx)} />
    );
    if (isCollapsed) {
        return (
            <section className={clsx(styles.task)}>
                <div className={clsx(styles.unit)} {...UNIT_PROPS}>
                    {header}
                    <GradingBox />
                </div>
            </section>
        );
    }
    const [first, ...rest] = evaluatedItems(task);
    return (
        <section className={clsx(styles.task)}>
            <div className={clsx(styles.unit)} {...UNIT_PROPS}>
                {header}
                {task.placeholder && <Placeholder task={task} />}
                {first && <Row item={first} studentId={studentId} teacherId={teacherId} />}
            </div>
            {rest.map((item, idx) => (
                <div key={idx} className={clsx(styles.unit)} {...UNIT_PROPS}>
                    <Row item={item} studentId={studentId} teacherId={teacherId} />
                </div>
            ))}
        </section>
    );
});

export default TaskEvaluation;
