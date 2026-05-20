import { _decorator, Component, Node, tween, Vec3, UIOpacity } from 'cc';
import { AudioManager } from './AudioManager';
const { ccclass, property } = _decorator;

@ccclass('CompleteOverlay')
export class CompleteOverlay extends Component {
    @property(Node) panelNode: Node = null!;
    @property([Node]) stars: Node[] = [];
    @property(Node) titleNode: Node = null!;
    @property(Node) playAgainButton: Node = null!;

    private _onPlayAgain: (() => void) | null = null;

    setOnPlayAgain(callback: () => void) {
        this._onPlayAgain = callback;
    }

    onEnable() {
        AudioManager.instance?.playSFX('audio/sfx-complete');
        this.playEntrance();
    }

    private playEntrance() {
        this.panelNode.scale = new Vec3(0.8, 0.8, 1);
        const opacity = this.panelNode.getComponent(UIOpacity)
            || this.panelNode.addComponent(UIOpacity);
        opacity.opacity = 0;

        tween(this.panelNode)
            .to(0.4, { scale: new Vec3(1, 1, 1) }, { easing: 'backOut' })
            .start();
        tween(opacity)
            .to(0.3, { opacity: 255 })
            .start();

        for (let i = 0; i < this.stars.length; i++) {
            const star = this.stars[i];
            star.scale = new Vec3(0, 0, 1);
            tween(star)
                .delay(0.3 + i * 0.2)
                .to(0.4, { scale: new Vec3(1, 1, 1) }, { easing: 'backOut' })
                .call(() => this.startStarBounce(star))
                .start();
        }

        this.titleNode.scale = new Vec3(0.5, 0.5, 1);
        tween(this.titleNode)
            .delay(0.8)
            .to(0.4, { scale: new Vec3(1, 1, 1) }, { easing: 'backOut' })
            .start();

        this.playAgainButton.scale = new Vec3(0, 0, 1);
        tween(this.playAgainButton)
            .delay(1.2)
            .to(0.4, { scale: new Vec3(1, 1, 1) }, { easing: 'backOut' })
            .start();
    }

    private startStarBounce(star: Node) {
        tween(star)
            .repeatForever(
                tween()
                    .to(1.5, { position: new Vec3(star.position.x, star.position.y + 8, 0) },
                        { easing: 'sineInOut' })
                    .to(1.5, { position: new Vec3(star.position.x, star.position.y, 0) },
                        { easing: 'sineInOut' })
            )
            .start();
    }

    onPlayAgainClicked() {
        AudioManager.instance?.playSFX('audio/sfx-click');
        this._onPlayAgain?.();
    }
}
