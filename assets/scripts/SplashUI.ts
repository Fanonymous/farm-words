import { _decorator, Component, Node, tween, Vec3, UIOpacity } from 'cc';
import { GlassButton } from './GlassButton';
import { AudioManager } from './AudioManager';
const { ccclass, property } = _decorator;

@ccclass('SplashUI')
export class SplashUI extends Component {
    @property(Node) logoNode: Node = null!;
    @property(Node) playButton: Node = null!;
    @property(Node) volumeButton: Node = null!;

    private _onPlay: (() => void) | null = null;

    setOnPlay(callback: () => void) {
        this._onPlay = callback;
    }

    onEnable() {
        this.playEntrance();
        const playBtn = this.playButton.getComponent(GlassButton);
        if (playBtn) playBtn.startFloating();
    }

    private playEntrance() {
        this.logoNode.scale = new Vec3(0.8, 0.8, 1);
        const logoOpacity = this.logoNode.getComponent(UIOpacity)
            || this.logoNode.addComponent(UIOpacity);
        logoOpacity.opacity = 0;

        tween(this.logoNode)
            .to(0.5, { scale: new Vec3(1, 1, 1) }, { easing: 'backOut' })
            .start();
        tween(logoOpacity)
            .to(0.5, { opacity: 255 })
            .start();

        this.playButton.scale = new Vec3(0, 0, 1);
        tween(this.playButton)
            .delay(0.3)
            .to(0.4, { scale: new Vec3(1, 1, 1) }, { easing: 'backOut' })
            .start();
    }

    onPlayClicked() {
        AudioManager.instance?.playSFX('audio/sfx-click');
        this._onPlay?.();
    }

    onVolumeClicked() {
        AudioManager.instance?.toggleMute();
    }
}
