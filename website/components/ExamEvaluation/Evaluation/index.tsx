import type ExamEvaluationView from '@tdev-models/ExamEvaluation/ExamEvaluationView';
import clsx from 'clsx';
import { observer } from 'mobx-react-lite';
import StudentEvaluation from './StudentEvaluation';
import styles from './styles.module.scss';

interface Props {
    view: ExamEvaluationView;
    teacherId: string;
}

/** submissions of every student beside the model solution, laid out for printing */
const Evaluation = observer(({ view, teacherId }: Props) => {
    if (view.students.length === 0) {
        return <div className="alert alert--info">Die Lerngruppe enthält keine Schüler:innen.</div>;
    }
    return (
        <div className={clsx(styles.evaluation)}>
            {view.students.map((student, idx) => (
                <StudentEvaluation
                    key={`${student.id}-${idx}`}
                    exam={view.exam}
                    student={student}
                    groupName={view.groupName}
                    teacherId={teacherId}
                    printSettings={view.printSettings}
                />
            ))}
        </div>
    );
});

export default Evaluation;
