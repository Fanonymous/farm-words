import { _decorator, Component, Node, Sprite, tween, Vec3 } from 'cc';
import { WordItem } from './GameManager';
import { AudioManager } from './AudioManager';
const { ccclass, property } = _decorator;

@ccclass('FarmItem')
export class FarmItem extends Component {
    @property itemId: string = '';
    @property(Node) checkMark: Node = null!;
    @property(Sprite) itemSprite: Sprite = null!;

    private _wordItem: WordItem | null = null;
    private _completed: boolean = false;
    private _onClicked: ((item: WordItem) => void) | null = null;

    setData(wordItem: WordItem, onClicked: (item: WordItem) => void) {
        this._wordItem = wordItem;
        this._onClicked = onClicked;
        this.itemId = wordItem.id;
    }

    onLoad() {
        this.node.on(Node.EventType.TOUCH_END, this.onClick, this);
        this.startBreathing();
    }

    private startBreathing() {
        tween(this.node)
            .repeatForever(
                tween()
                    .to(1, { scale: new Vec3(1.02, 1.02, 1) }, { easing: 'sineInOut' })
                    .to(1, { scale: new Vec3(0.98, 0.98, 1) }, { easing: 'sineInOut' })
            )
            .start();
    }

    private onClick() {
        if (this._completed || !this._wordItem) return;

        tween(this.node).stop();
        tween(this.node)
            .to(0.15, { scale: new Vec3(1.1, 1.1, 1) }, { easing: 'backOut' })
            .to(0.15, { scale: new Vec3(1, 1, 1) })
            .start();

        AudioManager.instance?.playWord(this._wordItem.word);

        this.scheduleOnce(() => {
            this._onClicked?.(this._wordItem!);
        }, 1.0);
    }

    markCompleted() {
        this._completed = true;
        if (this.checkMark) {
            this.checkMark.active = true;
            this.checkMark.scale = new Vec3(0, 0, 1);
            tween(this.checkMark)
                .to(0.3, { scale: new Vec3(1, 1, 1) }, { easing: 'backOut' })
                .start();
        }
    }

    onDestroy() {
        this.node.off(Node.EventType.TOUCH_END, this.onClick, this);
    }
}
