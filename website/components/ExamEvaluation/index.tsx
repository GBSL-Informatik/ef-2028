import { useStore } from '@tdev-hooks/useStore';
import { Exam } from '@tdev-models/ExamEvaluation/Exam';
import ExamEvaluationView from '@tdev-models/ExamEvaluation/ExamEvaluationView';
import { preparePrint } from '@tdev-models/ExamEvaluation/pagination';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import { observer } from 'mobx-react-lite';
import React from 'react';
import Controls from './Controls';
import Evaluation from './Evaluation';
import SolutionEditor from './SolutionEditor';
import styles from './styles.module.scss';

const usePrintPreparation = () => {
    React.useEffect(() => {
        // printing via Ctrl+P bypasses the print button
        const onBeforePrint = () => preparePrint();
        window.addEventListener('beforeprint', onBeforePrint);
        return () => window.removeEventListener('beforeprint', onBeforePrint);
    }, []);
};

interface Props {
    exam: Exam;
}

const ExamEvaluation = observer(({ exam }: Props) => {
    const userStore = useStore('userStore');
    const groupStore = useStore('studentGroupStore');
    const documentStore = useStore('documentStore');
    const [view] = React.useState(() => new ExamEvaluationView(exam, userStore, groupStore, documentStore));
    const current = userStore.current;
    usePrintPreparation();

    return (
        <Layout title={`Auswertung: ${exam.title}`} description="Auswertung der Prüfung für eine Lerngruppe">
            <main className={clsx(styles.main)}>
                <h1 className={clsx(styles.title)}>Auswertung: {exam.title}</h1>
                {current?.hasElevatedAccess ? (
                    <>
                        <Controls view={view} />
                        {view.showEvaluation ? (
                            <Evaluation view={view} teacherId={current.id} />
                        ) : (
                            <SolutionEditor exam={exam} />
                        )}
                    </>
                ) : (
                    <div className="alert alert--warning">
                        Diese Seite ist nur für Lehrpersonen verfügbar.
                    </div>
                )}
            </main>
        </Layout>
    );
});

export default ExamEvaluation;
