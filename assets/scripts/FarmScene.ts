import { _decorator, Component, Node } from 'cc';
import { FarmItem } from './FarmItem';
import { ProgressBar } from './ProgressBar';
import { GameManager, WordItem } from './GameManager';
const { ccclass, property } = _decorator;

@ccclass('FarmScene')
export class FarmScene extends Component {
    @property([FarmItem])
    farmItems: FarmItem[] = [];

    @property(ProgressBar)
    progressBar: ProgressBar = null!;

    private _gameManager: GameManager | null = null;

    init(gameManager: GameManager) {
        this._gameManager = gameManager;
        for (const item of this.farmItems) {
            const wordData = GameManager.WORDS.find(w => w.id === item.itemId);
            if (wordData) {
                item.setData(wordData, (w) => this.onItemClicked(w));
            }
        }
    }

    onEnable() {
        this.refreshState();
    }

    refreshState() {
        if (!this._gameManager) return;
        this.progressBar.updateProgress(this._gameManager.completedCount);
        for (const item of this.farmItems) {
            if (this._gameManager.isWordCompleted(item.itemId)) {
                item.markCompleted();
            }
        }
    }

    private onItemClicked(word: WordItem) {
        this._gameManager?.onItemClicked(word);
    }

    reset() {
        this.progressBar.reset();
    }
}
