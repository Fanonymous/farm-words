import { _decorator, Component, Node, Color, Sprite, tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

const COLOR_INACTIVE = new Color(255, 255, 255, 64);
const COLOR_ACTIVE = new Color(244, 208, 63, 255);

@ccclass('ProgressBar')
export class ProgressBar extends Component {
    @property([Node])
    dots: Node[] = [];

    private _count: number = 0;

    updateProgress(completedCount: number) {
        this._count = completedCount;
        for (let i = 0; i < this.dots.length; i++) {
            const dot = this.dots[i];
            const sprite = dot.getComponent(Sprite);
            if (!sprite) continue;

            if (i < completedCount) {
                sprite.color = COLOR_ACTIVE;
                this.pulseDot(dot);
            } else {
                sprite.color = COLOR_INACTIVE;
            }
        }
    }

    private pulseDot(dot: Node) {
        tween(dot)
            .repeatForever(
                tween()
                    .to(0.6, { scale: new Vec3(1.15, 1.15, 1) }, { easing: 'sineInOut' })
                    .to(0.6, { scale: new Vec3(1, 1, 1) }, { easing: 'sineInOut' })
            )
            .start();
    }

    reset() {
        this._count = 0;
        for (const dot of this.dots) {
            const sprite = dot.getComponent(Sprite);
            if (sprite) sprite.color = COLOR_INACTIVE;
            tween(dot).stop();
            dot.scale = new Vec3(1, 1, 1);
        }
    }
}
