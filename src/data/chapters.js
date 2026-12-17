export const chapters = [
  {
    id: 1,
    title: '搬到对面楼',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '9 月',
    theme: '一棵大樟树、一张报名表、一句“自己看着自己”',
    intro:
      '九月一日，全校搬进了对面的新楼。我们班在北楼三层，窗外一棵大樟树，叶子哗啦啦地响。陈老师说，中年级的孩子夹在中间，最需要自己看着自己。从自己抄作业、当图书角管理员，到中秋的月亮和一张传下来的报名表——四年级，就这样开了头。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '九月清晨的新校舍走廊，女孩背着书包站在三层窗边，窗外一棵大樟树枝叶浓密，晨光斜斜照进来',
    color: '#B98A3E',
    soft: '#FBF0D7'
  },
  {
    id: 2,
    title: '金秋的响动',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '10 月',
    theme: '一声“咚”、一条河、一份变短又变长的名单',
    intro:
      '十月是响的：国庆我们推着弟弟去看河，他自己翻了个身，“咚”的一声把全家惊起来；中旬开始认生，他心里的名单上，人越来越少；月底，依菡的画挂进了画展最角落——一位老爷爷在留言簿上，给我们上了一课。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '十月河岸边，女孩推着婴儿车沿土路慢慢走，芦苇弯腰，白鹭立在浅水，秋阳明亮',
    color: '#B56C67',
    soft: '#FAE8E5'
  },
  {
    id: 3,
    title: '雪落下来之前',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '11 月',
    theme: '一个量角器、一句“啊咕”、一场义卖',
    intro:
      '期中卷子发下来，量角器的外圈给我上了一课。这个月家里也热闹：立冬全家包饺子，弟弟尝到奶以外的第一种味儿，随后冒出一句“啊咕”；月底，初雪落下来，义卖场上我摆出全校唯一的故事摊——一块钱，一个故事。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '十一月教室窗边，女孩望着窗外初雪，桌上摊着一张画了红叉的试卷，暖气片上搭着围巾',
    color: '#5E8B7D',
    soft: '#E9F2EF'
  },
  {
    id: 4,
    title: '十二月，慢慢长',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '12 月',
    theme: '第一口米糊、第一颗牙、第一场影子戏',
    intro:
      '十二月的日历撕得很快。弟弟的第一口米糊是我喂的，第一颗牙咬在了我的手指上；玻璃上长出冰花森林，消寒图的第一瓣是他按的。月末，我们排了一出影子戏《晾衣绳上的月亮》；旧年的最后一天，月亮在白布上慢慢升起来。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '十二月夜晚的书桌前，女孩伏案抄写错题，台灯照亮桌面，窗玻璃上结着羽毛状的冰花',
    color: '#4F7FA6',
    soft: '#E8F1F8'
  },
  {
    id: 5,
    title: '一月的台阶',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '1 月',
    theme: '会坐、会爬、会写“慢慢来”',
    intro:
      '元旦那天，弟弟坐稳了；一个星期后，他追着一只黄绿球满屋子爬。错题本一页一页补，卡片一张一张抓，期末的台阶一级一级上。结业日，陈老师发下三样东西，还有一张纸条——上面写着：楼换了，树没换。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '一月午后的教室，桌椅摆得整整齐齐，黑板上写着“结业”，女孩坐在窗边课桌前收拾书包，樟树常绿',
    color: '#7C649C',
    soft: '#F1EAF7'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
