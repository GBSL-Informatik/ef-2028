import useFindExamDoc from '@tdev-hooks/useFindExamDoc';
import { Exam } from '@tdev-models/ExamEvaluation/Exam';
import { FOOTER_PROPS, studentProps, UNIT_PROPS } from '@tdev-models/ExamEvaluation/pagination';
import PrintSettings from '@tdev-models/ExamEvaluation/PrintSettings';
import type User from '@tdev-models/User';
import clsx from 'clsx';
import { observer } from 'mobx-react-lite';
import styles from './styles.module.scss';
import TaskEvaluation from './TaskEvaluation';

interface Props {
    exam: Exam;
    student: User;
    groupName: string;
    teacherId: string;
    printSettings: PrintSettings;
}

const StudentEvaluation = observer(({ exam, student, groupName, teacherId, printSettings }: Props) => {
    const findDoc = useFindExamDoc();
    const codeDocCount = exam.tasks
        .flatMap((t) => t.items)
        .filter((item) => item.kind === 'code' && findDoc(item, student.id)).length;
    return (
        <>
            <article className={clsx(styles.student)} {...studentProps(student.id)}>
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
                        taskIdx={tIdx}
                        printSettings={printSettings}
                    />
                ))}
                {/* pushes the grading to the bottom of the last printed page */}
                <div className={clsx(styles.spacer)} />
                <div className={clsx(styles.grading, styles.unit)} {...FOOTER_PROPS}>
                    <span>Punkte:</span>
                    <span className={clsx(styles.gradingLine)} />
                    <span>Note:</span>
                    <span className={clsx(styles.gradingLine)} />
                </div>
            </article>
            <div className={clsx(styles.blankPage)}>Diese Seite wurde absichtlich leer gelassen.</div>
        </>
    );
});

export default StudentEvaluation;
