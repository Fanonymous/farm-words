import { _decorator, Component, Node, tween, Vec3, EventHandler } from 'cc';
import { AudioManager } from './AudioManager';
const { ccclass, property } = _decorator;

@ccclass('GlassButton')
export class GlassButton extends Component {
    @property([EventHandler])
    clickEvents: EventHandler[] = [];

    private _originalScale: Vec3 = new Vec3(1, 1, 1);
    private _floating: boolean = false;

    onLoad() {
        this._originalScale = this.node.scale.clone();
        this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.on(Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    }

    startFloating() {
        if (this._floating) return;
        this._floating = true;
        const baseY = this.node.position.y;
        tween(this.node)
            .repeatForever(
                tween()
                    .to(1, { position: new Vec3(this.node.position.x, baseY + 4, 0) },
                        { easing: 'sineInOut' })
                    .to(1, { position: new Vec3(this.node.position.x, baseY - 4, 0) },
                        { easing: 'sineInOut' })
            )
            .start();
    }

    private onTouchStart() {
        tween(this.node)
            .to(0.1, { scale: new Vec3(
                this._originalScale.x * 0.96,
                this._originalScale.y * 0.96,
                1
            ) }, { easing: 'sineOut' })
            .start();
    }

    private onTouchEnd() {
        tween(this.node)
            .to(0.1, { scale: this._originalScale }, { easing: 'sineOut' })
            .call(() => {
                EventHandler.emitEvents(this.clickEvents, this);
                AudioManager.instance?.playSFX('audio/sfx-click');
            })
            .start();
    }

    onDestroy() {
        this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.off(Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    }
}
