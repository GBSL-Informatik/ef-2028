import type User from '@tdev-models/User';
import type { RootStore } from '@tdev-stores/rootStore';
import { orderBy } from 'es-toolkit/array';
import { action, computed, observable } from 'mobx';
import { Exam } from './Exam';
import loadSubmissions from './loadSubmissions';
import PrintSettings from './PrintSettings';

type LoadState = 'idle' | 'loading' | 'done' | 'error';
/** `test` shows the teacher's own answers as two copies, to check the blank page between two exams */
type Evaluated = { mode: 'test' } | { mode: 'group'; groupId: string };
const TEST_COPIES = 2;

/** State of one evaluation page, lives as long as the page. */
class ExamEvaluationView {
    readonly exam: Exam;
    readonly root: RootStore;
    readonly printSettings = new PrintSettings();
    @observable accessor groupId = '';
    @observable accessor loadState: LoadState = 'idle';
    @observable accessor evaluated: Evaluated | null = null;

    constructor(exam: Exam, root: RootStore) {
        this.exam = exam;
        this.root = root;
    }

    @computed
    get groups() {
        return orderBy(
            this.root.studentGroupStore.studentGroups.filter((g) => g.isActive),
            [(g) => g.parentIds.length, 'name'],
            ['asc', 'asc']
        );
    }

    @computed
    get group() {
        return this.groups.find((g) => g.id === this.groupId);
    }

    get isLoading() {
        return this.loadState === 'loading';
    }

    get isTest() {
        return this.evaluated?.mode === 'test';
    }

    /** undefined after switching the group: its submissions are not loaded yet */
    @computed
    get evaluatedGroup() {
        const isLoadedGroup = this.evaluated?.mode === 'group' && this.evaluated.groupId === this.groupId;
        return isLoadedGroup ? this.group : undefined;
    }

    get showEvaluation() {
        return this.isTest || !!this.evaluatedGroup;
    }

    @computed
    get students(): User[] {
        const current = this.root.userStore.current;
        if (this.isTest && current) {
            return Array.from({ length: TEST_COPIES }, () => current);
        }
        if (!this.evaluatedGroup) {
            return [];
        }
        return orderBy(this.evaluatedGroup.students, ['lastName', 'firstName'], ['asc', 'asc']);
    }

    get groupName() {
        return this.isTest ? 'Testdruck' : (this.evaluatedGroup?.name ?? '');
    }

    @action
    setGroupId(groupId: string) {
        this.groupId = groupId;
    }

    @action
    showSolution() {
        this.evaluated = null;
    }

    evaluateGroup() {
        const group = this.group;
        if (!group) {
            return;
        }
        const studentIds = group.students.map((student) => student.id);
        this.evaluate({ mode: 'group', groupId: group.id }, studentIds);
    }

    evaluateTest() {
        this.evaluate({ mode: 'test' });
    }

    @action
    private evaluate(target: Evaluated, studentIds: string[] = []) {
        const current = this.root.userStore.current;
        if (!current) {
            return;
        }
        this.loadState = 'loading';
        loadSubmissions(this.exam, new Set([current.id, ...studentIds]), this.root.documentStore)
            .then(
                action(() => {
                    this.loadState = 'done';
                    this.evaluated = target;
                })
            )
            .catch(
                action((err) => {
                    console.warn('Error loading documents', err);
                    this.loadState = 'error';
                })
            );
    }
}

export default ExamEvaluationView;
