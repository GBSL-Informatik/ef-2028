import type User from '@tdev-models/User';
import clsx from 'clsx';
import { observer } from 'mobx-react-lite';
import { Exam } from '../model';
import { FOOTER_ATTR, SPACER_ATTR, STUDENT_ATTR, UNIT_PROPS } from '../pagination';
import PrintSettings from '../PrintSettings';
import styles from '../styles.module.scss';
import useFindDoc from '../useFindDoc';
import TaskEvaluation from './TaskEvaluation';

interface Props {
    exam: Exam;
    student: User;
    groupName: string;
    teacherId: string;
    printSettings: PrintSettings;
}

const StudentEvaluation = observer(({ exam, student, groupName, teacherId, printSettings }: Props) => {
    const findDoc = useFindDoc();
    const codeDocCount = exam.tasks
        .flatMap((t) => t.items)
        .filter((item) => item.kind === 'code' && findDoc(item, student.id)).length;
    return (
        <article className={clsx(styles.student)} {...{ [STUDENT_ATTR]: student.id }}>
            <div className={clsx(styles.unit)} {...UNIT_PROPS}>
                <header className={clsx(styles.studentHeader)}>
                    <h2>
                        {student.lastName} {student.firstName}
                    </h2>
                    <div className={clsx(styles.meta)}>
                        <span>{exam.title}</span>
                        <span>{groupName}</span>
                        {codeDocCount === 0 && (
                            <span className={clsx(styles.warning)}>keine Code-Abgaben</span>
                        )}
                    </div>
                </header>
                <div className={clsx(styles.row, styles.columnHeader)}>
                    <div>Lösung {student.firstName}</div>
                    <div>Musterlösung</div>
                </div>
            </div>
            {exam.tasks.map((task, tIdx) => (
                <TaskEvaluation
                    key={tIdx}
                    task={task}
                    studentId={student.id}
                    teacherId={teacherId}
                    isCollapsed={printSettings.isCollapsed(tIdx)}
                    onToggle={() => printSettings.toggle(tIdx)}
                />
            ))}
            {/* schiebt die Bewertung im Druck an das Ende der letzten Seite */}
            <div className={clsx(styles.spacer)} {...{ [SPACER_ATTR]: true }} />
            <div className={clsx(styles.grading, styles.unit)} {...{ [FOOTER_ATTR]: true }}>
                <span>Punkte:</span>
                <span className={clsx(styles.gradingLine)} />
                <span>Note:</span>
                <span className={clsx(styles.gradingLine)} />
            </div>
        </article>
    );
});

export default StudentEvaluation;
