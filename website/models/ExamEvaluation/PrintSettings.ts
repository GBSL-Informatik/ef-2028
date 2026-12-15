import { action, observable } from 'mobx';

/** Tasks printed without submissions, for all students. Deliberately not persisted. */
class PrintSettings {
    // A map instead of a set: ObservableSet.has() tracks the whole set.
    readonly collapsedTasks = observable.map<number, true>();

    isCollapsed(taskIdx: number) {
        return this.collapsedTasks.has(taskIdx);
    }

    @action
    toggle(taskIdx: number) {
        if (this.collapsedTasks.has(taskIdx)) {
            this.collapsedTasks.delete(taskIdx);
            return;
        }
        this.collapsedTasks.set(taskIdx, true);
    }

    @action
    expandAll() {
        this.collapsedTasks.clear();
    }
}

export default PrintSettings;
