import Phaser from 'phaser';
import { advanceDay, harvestFruit, loadGameState, plantSeed, saveGameState, type GameState } from './state';

export type WorldCallbacks = {
  onSyncToApp?: (s: { coins: number }) => void;
};

export function createGame(parent: HTMLElement, cb: WorldCallbacks = {}) {
  const state: GameState = loadGameState();

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent,
    width: 900,
    height: 520,
    backgroundColor: '#070A12',
    physics: {
      default: 'arcade',
      arcade: { debug: false },
    },
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    scene: [makeScene(state, cb)],
  };

  const game = new Phaser.Game(config);
  return {
    destroy() {
      game.destroy(true);
    },
  };
}

function makeScene(state: GameState, cb: WorldCallbacks) {
  return class WorldScene extends Phaser.Scene {
    private player!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private coinsText!: Phaser.GameObjects.Text;
    private dayText!: Phaser.GameObjects.Text;
    private hintText!: Phaser.GameObjects.Text;
    private seedPlot!: Phaser.GameObjects.Rectangle;
    private tree!: Phaser.GameObjects.Container;
    private missionCoins: Phaser.GameObjects.Ellipse[] = [];
    private missionRemaining = 0;

    constructor() {
      super('WorldScene');
    }

    create() {
      const W = this.scale.width;
      const H = this.scale.height;

      // ground
      const bg = this.add.rectangle(W / 2, H / 2, W, H, 0x070a12);
      bg.setDepth(-10);

      // neon stripes
      this.add.rectangle(W * 0.25, H * 0.25, W * 0.8, 6, 0x00e5ff, 0.35);
      this.add.rectangle(W * 0.75, H * 0.35, W * 0.8, 6, 0xff00f5, 0.30);
      this.add.rectangle(W * 0.50, H * 0.85, W * 0.9, 6, 0x7cff00, 0.18);

      // HUD
      this.coinsText = this.add.text(18, 14, '', { fontFamily: 'system-ui', fontSize: '16px', color: '#ffffff' });
      this.dayText = this.add.text(18, 36, '', { fontFamily: 'system-ui', fontSize: '14px', color: '#ffffff', opacity: '0.9' } as any);
      this.hintText = this.add.text(18, 62, '', { fontFamily: 'system-ui', fontSize: '13px', color: '#ffffff', wordWrap: { width: 520 } });

      // player (simple shape)
      const g = this.add.graphics();
      g.fillStyle(0x00e5ff, 1);
      g.fillRoundedRect(0, 0, 28, 28, 8);
      g.generateTexture('playerTex', 28, 28);
      g.destroy();

      this.player = this.physics.add.sprite(W * 0.2, H * 0.72, 'playerTex');
      this.player.setCollideWorldBounds(true);

      this.cursors = this.input.keyboard!.createCursorKeys();

      // Seed plot
      this.seedPlot = this.add.rectangle(W * 0.72, H * 0.70, 140, 80, 0xffb703, 0.18);
      this.seedPlot.setStrokeStyle(2, 0xffb703, 0.6);
      this.seedPlot.setInteractive({ useHandCursor: true });
      this.seedPlot.on('pointerdown', () => this.handlePlot());

      const plotLabel = this.add.text(this.seedPlot.x - 55, this.seedPlot.y - 52, 'HUERTO', {
        fontFamily: 'system-ui',
        fontSize: '14px',
        color: '#ffffff',
      });

      // Tree container (built from shapes)
      this.tree = this.add.container(this.seedPlot.x, this.seedPlot.y - 10);
      this.redrawTree();

      // Mission coins
      this.spawnMission();

      // Collisions / overlaps
      this.missionCoins.forEach((c) => {
        this.physics.add.overlap(this.player, c as any, () => this.collectCoin(c));
      });

      this.updateHud();
      this.updateHint();

      // tap to move (simple): tap sets velocity toward pointer for a short time
      this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
        if (p.x < 200 && p.y > H - 160) return; // avoid dpad area (overlay)
        const dx = p.worldX - this.player.x;
        const dy = p.worldY - this.player.y;
        const len = Math.max(1, Math.hypot(dx, dy));
        const speed = 160;
        this.player.setVelocity((dx / len) * speed, (dy / len) * speed);
        this.time.delayedCall(220, () => this.player.setVelocity(0, 0));
      });

      plotLabel.setAlpha(0.85);
    }

    private spawnMission() {
      // simple mission: collect 5 neon orbs -> day advances automatically
      // clear old
      this.missionCoins.forEach((c) => c.destroy());
      this.missionCoins = [];
      this.missionRemaining = 5;

      const W = this.scale.width;
      const H = this.scale.height;
      const colors = [0x00e5ff, 0xff00f5, 0x7cff00, 0xffb703, 0x8ecae6];

      for (let i = 0; i < 5; i++) {
        const x = Phaser.Math.Between(60, Math.floor(W * 0.62));
        const y = Phaser.Math.Between(110, Math.floor(H * 0.88));
        const col = colors[i % colors.length];
        const orb = this.add.ellipse(x, y, 18, 18, col, 0.85);
        (orb as any).setDepth(1);
        this.tweens.add({ targets: orb, scale: 1.15, yoyo: true, repeat: -1, duration: 450 + i * 30, ease: 'sine.inOut' });
        this.missionCoins.push(orb);
      }
    }

    private collectCoin(orb: Phaser.GameObjects.Ellipse) {
      if (!orb.active) return;
      orb.disableInteractive?.();
      orb.setActive(false);
      orb.setVisible(false);
      orb.destroy();

      state.coins += 2;
      this.missionRemaining -= 1;
      this.updateHud();

      if (this.missionRemaining <= 0) {
        // Mission complete -> automatic day advance
        advanceDay(state);
        // small completion bonus
        state.coins += 3;
        saveGameState(state);
        cb.onSyncToApp?.({ coins: state.coins });

        this.cameras.main.flash(120, 0, 229, 255);
        this.redrawTree();
        this.updateHud();
        this.updateHint(true);
        this.spawnMission();
        // rebind overlaps
        this.missionCoins.forEach((c) => {
          this.physics.add.overlap(this.player, c as any, () => this.collectCoin(c));
        });
      }
    }

    private handlePlot() {
      // planting / harvesting
      if (state.treeStage === 3) {
        const reward = harvestFruit(state);
        saveGameState(state);
        cb.onSyncToApp?.({ coins: state.coins });
        this.cameras.main.flash(140, 124, 255, 0);
        this.redrawTree();
        this.updateHud();
        this.hintText.setText(`¡Cosechaste fruta! +${reward} 🪙. Planta otra semilla.`);
        return;
      }

      if (state.plantedAtDay === null) {
        // planting costs 10
        if (state.coins < 10) {
          this.hintText.setText('Necesitas 10 🪙 para plantar una semilla. Junta orbes para ganar 🪙.');
          return;
        }
        state.coins -= 10;
        plantSeed(state);
        saveGameState(state);
        cb.onSyncToApp?.({ coins: state.coins });
        this.redrawTree();
        this.updateHud();
        this.hintText.setText('¡Semilla plantada! Completa misiones (días) para que crezca.');
      } else {
        this.updateHint();
      }
    }

    private redrawTree() {
      this.tree.removeAll(true);

      // base plot marker
      const soil = this.add.rectangle(0, 32, 88, 20, 0x8d5524, 0.35);
      this.tree.add(soil);

      if (state.plantedAtDay === null) {
        const t = this.add.text(-38, -12, '🌱 ?', { fontFamily: 'system-ui', fontSize: '18px', color: '#ffffff' });
        t.setAlpha(0.85);
        this.tree.add(t);
        return;
      }

      if (state.treeStage === 0) {
        const seed = this.add.circle(0, 10, 6, 0xffb703, 0.9);
        this.tree.add(seed);
      }

      if (state.treeStage >= 1) {
        const sprout = this.add.rectangle(0, 4, 10, 24, 0x7cff00, 0.75);
        this.tree.add(sprout);
      }

      if (state.treeStage >= 2) {
        const trunk = this.add.rectangle(0, 6, 12, 38, 0x8d5524, 0.65);
        const crown = this.add.circle(0, -16, 22, 0x06d6a0, 0.55);
        this.tree.add(trunk);
        this.tree.add(crown);
      }

      if (state.treeStage === 3) {
        const trunk = this.add.rectangle(0, 6, 12, 40, 0x8d5524, 0.75);
        const crown = this.add.circle(0, -18, 24, 0x06d6a0, 0.65);
        const fruit1 = this.add.circle(-10, -20, 5, 0xff00f5, 0.85);
        const fruit2 = this.add.circle(10, -10, 5, 0x00e5ff, 0.85);
        this.tree.add(trunk);
        this.tree.add(crown);
        this.tree.add(fruit1);
        this.tree.add(fruit2);

        this.tweens.add({ targets: [fruit1, fruit2], y: '-=3', yoyo: true, repeat: -1, duration: 420, ease: 'sine.inOut' });
      }
    }

    private updateHud() {
      this.coinsText.setText(`🪙 ${state.coins}`);
      this.dayText.setText(`Día ${state.day} · Misión: recoge 5 orbes (queda ${this.missionRemaining})`);
    }

    private updateHint(justAdvanced = false) {
      if (justAdvanced) {
        this.hintText.setText('¡Nuevo día! Tu árbol puede crecer. Ve al HUERTO.');
        return;
      }

      if (state.plantedAtDay === null) {
        this.hintText.setText('Ve al HUERTO (cuadro amarillo) para plantar una semilla (costo 10 🪙).');
      } else if (state.treeStage === 3) {
        this.hintText.setText('¡Tu árbol tiene fruta! Toca el HUERTO para cosechar (ganas 🪙).');
      } else {
        this.hintText.setText('Completa misiones para que pasen días y tu árbol crezca.');
      }
    }

    update() {
      const speed = 170;
      let vx = 0;
      let vy = 0;

      if (this.cursors.left?.isDown) vx = -speed;
      else if (this.cursors.right?.isDown) vx = speed;

      if (this.cursors.up?.isDown) vy = -speed;
      else if (this.cursors.down?.isDown) vy = speed;

      // if keyboard not active, preserve existing velocity (tap-to-move)
      if (vx !== 0 || vy !== 0) {
        this.player.setVelocity(vx, vy);
      }
    }
  };
}
