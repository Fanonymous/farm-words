import { _decorator, Component, AudioSource, resources, AudioClip } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('AudioManager')
export class AudioManager extends Component {
    private static _instance: AudioManager | null = null;
    static get instance(): AudioManager | null { return AudioManager._instance; }

    @property(AudioSource) bgmSource: AudioSource = null!;
    @property(AudioSource) sfxSource: AudioSource = null!;

    private _muted: boolean = false;

    onLoad() {
        if (AudioManager._instance) {
            this.node.destroy();
            return;
        }
        AudioManager._instance = this;
    }

    get muted(): boolean { return this._muted; }

    toggleMute() {
        this._muted = !this._muted;
        this.bgmSource.volume = this._muted ? 0 : 0.3;
        this.sfxSource.volume = this._muted ? 0 : 1;
    }

    playBGM() {
        resources.load('audio/bgm', AudioClip, (err, clip) => {
            if (err || !clip) return;
            this.bgmSource.clip = clip;
            this.bgmSource.loop = true;
            this.bgmSource.volume = this._muted ? 0 : 0.3;
            this.bgmSource.play();
        });
    }

    stopBGM() {
        this.bgmSource.stop();
    }

    playSFX(path: string) {
        resources.load(path, AudioClip, (err, clip) => {
            if (err || !clip) return;
            this.sfxSource.clip = clip;
            this.sfxSource.volume = this._muted ? 0 : 1;
            this.sfxSource.play();
        });
    }

    playWord(word: string) {
        this.playSFX(`audio/word-${word}`);
    }
}
