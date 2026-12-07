import { DocsShell, type TocItem } from '../components/DocsShell';
import { PreviewStage } from '../components/PreviewStage';
import { useApp } from '../lib/app-context';

const scenes = {
  forms: {
    zh: 'iOS 表单',
    en: 'iOS form',
    blurbZh: '分组卡片、字段行、日期选择与开关，全部按 44 pt 行高和 16 pt 内边距排布。',
    blurbEn: 'Grouped cards, field rows, a date picker and switches on 44 pt rows with 16 pt insets.',
  },
  settings: {
    zh: '设置页',
    en: 'Settings',
    blurbZh: '大标题、分组列表、开关和底部标签栏组合成真实的 iOS 设置页面。',
    blurbEn: 'A large title, grouped lists, switches and a tab bar form a real iOS settings screen.',
  },
  list: {
    zh: '列表',
    en: 'List',
    blurbZh: '主副标题、图标、右侧值与 chevron；分隔线从文字起始位置内缩。',
    blurbEn: 'Titles, subtitles, icons, trailing values and chevrons, with separators inset to the text.',
  },
} as const;

export type SceneId = keyof typeof scenes;

const icons = {
  wifi: '<path d="M3 9a13 13 0 0 1 18 0M6.5 12.5a8 8 0 0 1 11 0M10 16a3 3 0 0 1 4 0"></path><circle cx="12" cy="19" r="1"></circle>',
  bluetooth: '<path d="m8 7 8 10-4 3V4l4 3-8 10"></path>',
  hotspot: '<circle cx="12" cy="12" r="3"></circle><path d="M5.5 5.5a9 9 0 0 0 0 13M18.5 5.5a9 9 0 0 1 0 13"></path>',
  bell: '<path d="M6 10a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6H4c.5-.5 2-2 2-6Z"></path><path d="M10 19a2 2 0 0 0 4 0"></path>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"></path>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3"></path>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18Z"></path>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z"></path><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"></path>',
} as const;

const iconTones: Record<keyof typeof icons, string> = {
  wifi: 'sky',
  bluetooth: 'indigo',
  hotspot: 'mint',
  bell: 'pink',
  moon: 'lavender',
  lock: 'orange',
  cloud: 'sky',
  book: 'violet',
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <span slot="icon" className="m-cell-icon" data-tone={iconTones[name]}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: icons[name] }}
      />
    </span>
  );
}

function FormsScene() {
  const { locale } = useApp();
  const zh = locale === 'zh';
  return (
    <div className="m-app">
      <div className="m-scroll scene-scroll">
        <m-nav-bar
          title={zh ? '新建活动' : 'New event'}
          backLabel={zh ? '返回' : 'Back'}
          large-title
        ></m-nav-bar>
        <p className="scene-intro">
          {zh ? '填写活动信息，带 * 的字段为必填。' : 'Event details. Fields marked * are required.'}
        </p>
        <m-list-section header={zh ? '活动信息' : 'Event details'}>
          <m-input inset label={zh ? '活动名称 *' : 'Name *'} value={zh ? '产品设计工作坊' : 'Product design workshop'}></m-input>
          <m-input inset label={zh ? '地点' : 'Location'} value={zh ? '上海 · 静安' : 'Shanghai · Jing’an'}></m-input>
          <m-date-picker label={zh ? '日期' : 'Date'} value="2026-12-12" locale={locale}></m-date-picker>
        </m-list-section>
        <m-list-section
          header={zh ? '报名设置' : 'Registration'}
          footer={zh ? '开启后，参与者需要你的审批才能加入。' : 'When on, people need your approval to join.'}
        >
          <m-list-cell title={zh ? '需要审批' : 'Require approval'}>
            <m-switch slot="trailing" checked label={zh ? '需要审批' : 'Require approval'}></m-switch>
          </m-list-cell>
          <m-list-cell title={zh ? '人数上限' : 'Capacity'} value="120" chevron interactive></m-list-cell>
          <m-list-cell title={zh ? '候补名单' : 'Waitlist'}>
            <m-switch slot="trailing" label={zh ? '候补名单' : 'Waitlist'}></m-switch>
          </m-list-cell>
        </m-list-section>
        <m-list-section
          header={zh ? '备注' : 'Notes'}
          footer={zh ? '备注会显示在邀请页底部。' : 'Notes appear at the bottom of the invite.'}
        >
          <m-input inset label={zh ? '给参与者的说明' : 'Message'} placeholder={zh ? '可选' : 'Optional'}></m-input>
        </m-list-section>
        <m-list-section header={zh ? '提醒' : 'Reminders'}>
          <m-list-cell title={zh ? '提前通知' : 'Notify before'} value={zh ? '1 天' : '1 day'} chevron interactive></m-list-cell>
          <m-list-cell title={zh ? '重复' : 'Repeat'} value={zh ? '不重复' : 'Never'} chevron interactive></m-list-cell>
          <m-list-cell title={zh ? '添加到日历' : 'Add to calendar'}>
            <m-switch slot="trailing" label={zh ? '添加到日历' : 'Add to calendar'}></m-switch>
          </m-list-cell>
        </m-list-section>
        <div className="scene-actions">
          <m-button variant="primary" block>
            {zh ? '创建活动' : 'Create event'}
          </m-button>
        </div>
      </div>
    </div>
  );
}

function SettingsScene() {
  const { locale } = useApp();
  const zh = locale === 'zh';
  return (
    <div className="m-app">
      <div className="m-scroll scene-scroll">
        <m-nav-bar title={zh ? '设置' : 'Settings'} large-title></m-nav-bar>
        <m-list-section header={zh ? '账户' : 'Account'}>
          <m-list-cell title="Lin Chen" subtitle="lin@acme.com" chevron interactive>
            <m-avatar slot="icon" name="Lin Chen" size={36} status="online"></m-avatar>
          </m-list-cell>
        </m-list-section>
        <m-list-section
          header={zh ? '通用' : 'General'}
          footer={zh ? '这些设置会同步到你的所有设备。' : 'These settings sync across all your devices.'}
        >
          <m-list-cell title={zh ? '无线局域网' : 'Wi-Fi'} value="Acme Office" icon-tone="sky">
            <Icon name="wifi" />
          </m-list-cell>
          <m-list-cell title={zh ? '蓝牙' : 'Bluetooth'} value={zh ? '开启' : 'On'} icon-tone="indigo">
            <Icon name="bluetooth" />
          </m-list-cell>
          <m-list-cell title={zh ? '个人热点' : 'Personal Hotspot'} subtitle={zh ? '共享蜂窝网络' : 'Share your cellular connection'} icon-tone="mint">
            <Icon name="hotspot" />
            <m-switch slot="trailing" checked label={zh ? '个人热点' : 'Personal Hotspot'}></m-switch>
          </m-list-cell>
          <m-list-cell title={zh ? '通知' : 'Notifications'} value={zh ? '允许' : 'Allowed'} chevron interactive icon-tone="pink">
            <Icon name="bell" />
          </m-list-cell>
        </m-list-section>
        <m-list-section header={zh ? '显示与亮度' : 'Display & Brightness'}>
          <m-list-cell title={zh ? '外观' : 'Appearance'} value={zh ? '浅色' : 'Light'} chevron interactive icon-tone="lavender">
            <Icon name="moon" />
          </m-list-cell>
          <m-list-cell title={zh ? '自动锁定' : 'Auto-Lock'} value={zh ? '2 分钟' : '2 minutes'} chevron interactive icon-tone="orange">
            <Icon name="lock" />
          </m-list-cell>
        </m-list-section>
      </div>
      <m-tab-bar
        value="settings"
        items={[
          { id: 'home', label: zh ? '首页' : 'Home', icon: 'home' },
          { id: 'library', label: zh ? '资料库' : 'Library', icon: 'library' },
          { id: 'search', label: zh ? '搜索' : 'Search', icon: 'search' },
          { id: 'settings', label: zh ? '设置' : 'Settings', icon: 'user' },
        ]}
      ></m-tab-bar>
    </div>
  );
}

function ListScene() {
  const { locale } = useApp();
  const zh = locale === 'zh';
  return (
    <div className="m-app">
      <div className="m-scroll scene-scroll">
        <m-nav-bar title={zh ? '资料库' : 'Library'} large-title></m-nav-bar>
        <div className="scene-filter">
          <m-segmented
            value="all"
            options={[
              { value: 'all', label: zh ? '全部' : 'All' },
              { value: 'design', label: zh ? '设计' : 'Design' },
              { value: 'code', label: zh ? '工程' : 'Code' },
              { value: 'motion', label: zh ? '动效' : 'Motion' },
            ]}
          ></m-segmented>
        </div>
        <m-list-section header={zh ? '最近更新' : 'Recently updated'}>
          <m-list-cell title={zh ? '安静的界面' : 'The Quiet Interface'} subtitle="Noah Williams" value={zh ? '2 天' : '2d'} chevron interactive icon-tone="violet">
            <Icon name="book" />
          </m-list-cell>
          <m-list-cell title={zh ? '系统而非屏幕' : 'Systems, Not Screens'} subtitle="Maya Ortiz" value={zh ? '3 天' : '3d'} chevron interactive icon-tone="sky">
            <Icon name="book" />
          </m-list-cell>
          <m-list-cell title={zh ? '网格与节奏' : 'Grids and Rhythm'} subtitle="Kenji Sato" value={zh ? '5 天' : '5d'} chevron interactive icon-tone="mint">
            <Icon name="book" />
          </m-list-cell>
        </m-list-section>
        <m-list-section
          header={zh ? '已保存' : 'Saved'}
          footer={zh ? '长按列表行可以快速移动或删除。' : 'Touch and hold a row to move or delete it.'}
        >
          <m-list-cell title={zh ? '情境中的编辑' : 'Editing in Context'} subtitle="Ana Silva" value={zh ? '1 周' : '1w'} chevron interactive></m-list-cell>
          <m-list-cell title={zh ? '克制的理由' : 'A Case for Restraint'} subtitle="Lin Chen" value={zh ? '1 周' : '1w'} chevron interactive></m-list-cell>
          <m-list-cell title={zh ? '动效即含义' : 'Motion as Meaning'} subtitle="Maya Ortiz" value={zh ? '2 周' : '2w'} chevron interactive></m-list-cell>
        </m-list-section>
      </div>
      <m-tab-bar
        value="library"
        items={[
          { id: 'home', label: zh ? '首页' : 'Home', icon: 'home' },
          { id: 'library', label: zh ? '资料库' : 'Library', icon: 'library' },
          { id: 'search', label: zh ? '搜索' : 'Search', icon: 'search' },
          { id: 'settings', label: zh ? '设置' : 'Settings', icon: 'user' },
        ]}
      ></m-tab-bar>
    </div>
  );
}

export function ScenePage({ id }: { id: SceneId }) {
  const { t, locale, theme } = useApp();
  const meta = scenes[id];
  const toc: TocItem[] = [
    { id: 'scene-preview', zh: '页面预览', en: 'Preview' },
    { id: 'scene-rules', zh: '对齐要点', en: 'Alignment notes' },
  ];

  return (
    <DocsShell path={`/scenes/${id}`} toc={toc}>
      <article className="prose scene-page">
        <header className="page-head">
          <span className="eyebrow">{t('真实页面', 'Real screen')}</span>
          <h1>{locale === 'zh' ? meta.zh : meta.en}</h1>
          <p className="lead">{locale === 'zh' ? meta.blurbZh : meta.blurbEn}</p>
        </header>

        <section id="scene-preview" className="doc-section">
          <div className="scene-stage" data-scene={id}>
            <PreviewStage platform="mobile" theme={theme} locale={locale} component={`scene-${id}`}>
              {id === 'forms' ? <FormsScene /> : id === 'settings' ? <SettingsScene /> : <ListScene />}
            </PreviewStage>
          </div>
        </section>

        <section id="scene-rules" className="doc-section">
          <h2>{t('对齐要点', 'Alignment notes')}</h2>
          <ul className="scene-notes">
            <li>{t('页面背景 #FBFBFE，卡片 #FFFFFF，行高 44 pt。', 'Grouped background #FBFBFE, cards #FFFFFF, 44 pt rows.')}</li>
            <li>{t('分隔线从文字起始位置内缩：有图标 64 px，无图标 16 px。', 'Separators inset to text: 64 px with an icon, 16 px without.')}</li>
            <li>{t('大标题 34/41 Regular，滚动 52 px 后收起为 17/22 Semibold。', 'Large title 34/41 Regular collapses to 17/22 Semibold after 52 px.')}</li>
            <li>{t('副标题与右侧值使用 #5E5B70，白底对比度 7.1:1。', 'Subtitles and values use #5E5B70 at 7.1:1 on white.')}</li>
          </ul>
        </section>
      </article>
    </DocsShell>
  );
}
