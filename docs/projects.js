// 图集和首页场景共用同一份素材。图片编号从 1 开始。
const islandScenes = [
  '群岛地图与岛屿切换', '暮溪镇全景', '河畔风车与飞艇', '烬铁王座全景', '雪峰下的山城',
  '月瀑王都全景', '圣树与宫殿长桥', '云上仙境全景', '桃林与悬空栈道', '血月古堡全景',
  '灯火与哥特式拱桥', '植被笔刷与叶色', '浮岛与木桥', '岛边瀑布', '广场圆塔',
  '朱柱与琉璃瓦', '钟楼与组合塔楼', '方楼与圆楼的木质连廊', '石墙上的拱门', '卧室与起居区',
  '壁炉与卧室', '喷泉边的交谈', '居民谱', '守卫与妹妹的故事', '驾驶飞艇俯瞰小镇',
  '御剑飞行', '秋日红叶', '冬雪与冰湖', '湖畔光影 · 光追关闭', '湖畔光影 · 光追开启'
];

const projects = [
  {
    id: 'cloth',
    group: 3,
    title: '基于OGC技术的余维对象无穿透仿真',
    name: '织境 ClothLab',
    members: ['黄志强', '黄天泽', '曹立恒'],
    category: '物理仿真',
    description: '抓住布角，给左右手分别画一条运动轨迹，观察丝绸与棉布怎样滑落、碰撞和堆叠。在「望月」关卡里，调整布面和视角，让分开的两段圆弧在屏幕上拼成满月。',
    repo: 'https://github.com/Tokur233/ClothLab',
    poster: 'images/cloth-1.webp',
    duration: '04:59',
    photos: ['双手抓取', '轨迹编辑', '牵引路径', '多层织物与球体', '布面接触', '布料与刚体', '双层织物']
  },
  {
    id: 'orbital',
    group: 12,
    title: '妈妈，我要当太空人——近地轨道微重力漫游与真实感太空物理渲染',
    members: ['郭伟豪', '曾潇锋', '孙显贺'],
    category: '场景渲染',
    description: '在距地面约 400 公里的轨道上，宇航员沿着安全绳移向太阳能翼板。Orbital EVA 用 Three.js 和 WebGL 2 实时绘制大气散射、云层和极光，还能倒回碎片撞击的瞬间，换一个视角观察。',
    repo: 'https://github.com/ZXFAgoni/orbital-eva',
    poster: 'images/orbital.webp',
    duration: '04:57',
    photos: ['近地轨道上的空间站', '舱外漫游与海面反光', '轨道日出', '极光下的空间站', '面罩中的极光', '舱外维修', '太阳能翼板碎片', '云层密度可视化', '近看地表与云层']
  },
  {
    id: 'shadow',
    group: 15,
    title: '影即是路 —— 基于实时投影轮廓与影子碰撞的三维解谜游戏',
    members: ['苑博为', '张添富', '于振尧'],
    category: '游戏设计',
    description: '聚光灯把屋顶、木箱和横梁的影子投到墙上。小人沿着剪影奔跑，在「初光回廊」「城市灯火」等关卡里寻找落脚点，收集沿途的宝石与星星。',
    poster: 'images/shadow.webp',
    duration: '06:11',
    photos: ['初光回廊 · 第一次跳跃', '初光回廊 · 穿过吊桥', '初光回廊 · 高低石柱', '城市灯火 · 悬空平台', '城市灯火 · 屋顶宝箱', '城市灯火 · 窗间连廊', '渡口破晓 · 木箱与星星', '渡口破晓 · 沿轨道前进', '渡口破晓 · 跨过货箱']
  },
  {
    id: 'walk',
    group: 23,
    title: '小小步——融合程序化动画、软体形变与地形交互的虚拟动物系统',
    members: ['朱欣博', '程长'],
    category: '角色动画',
    description: '当猫迈上台阶，哪只脚先落地？作品根据地形、速度和腿长规划落脚点，再用逆运动学求出关节姿态。切换骨骼和蒙皮权重视图，可以追踪每一步怎样带动身体。',
    repo: 'https://github.com/zxbzz/xiaoxiaobu',
    poster: 'images/walk.webp',
    duration: '04:00',
    photos: ['四只动物的步态', '布偶猫的毛发', '小狗的法线贴图', '狐狸的卡通光照', '肩部骨骼与蒙皮权重', '猫的解剖骨骼', '上台阶时的逆运动学', '沙地形变与足迹', '海面反射']
  },
  {
    id: 'lox',
    group: 17,
    title: 'Lox：光线解密盒子',
    members: ['赵子源', '许竞舟', '崔家硕'],
    category: '游戏设计',
    topic: '光线密室',
    description: '盒子的六个面各藏着一道光学谜题。旋转盒子，移动镜片，利用反射、折射和三棱镜的色散，把激光引向对应颜色的接收器，逐面解开机关。',
    repo: 'https://github.com/Hexa5586/Lox',
    poster: 'images/lox.webp',
    duration: '01:18',
    photos: ['六色机关', '立体视角', '透镜光路', '解锁']
  },
  {
    id: 'firefly',
    group: 4,
    title: '萤火群岛',
    members: ['高荣泽', '王子璇', '白文卓'],
    category: '游戏设计',
    topic: '三维搭建、场景交互',
    description: '用笔刷堆出山坡，在崖边引水成瀑，再给两座浮岛搭一座桥。建成小镇后，可以走进屋内、和居民对话，也可以搭乘飞艇俯瞰街巷。图集最后两张记录了同一处湖畔开启光线追踪前后的变化。',
    repo: 'https://github.com/lmxy666/Firefly-Islands',
    poster: 'images/islands/03.webp',
    duration: '04:52',
    photos: islandScenes,
    featuredPhotos: [6, 2, 4, 9, 11]
  },
  {
    group: 16,
    title: '长夜复明——基于三维光路追踪与跨舱机关联动的双视角解谜游戏',
    members: ['朱伟鹏', '范新明', '李英杰'],
    category: '游戏设计'
  }
];
