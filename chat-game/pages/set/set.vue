<template>
  <view class="container">
    <view class="header">
      <text class="title">定制前任性格</text>
    </view>

    <!-- 模板管理 -->
    <view class="section">
      <view class="section-title">模板管理</view>
      <view class="template-btns">
        <button class="pixel-btn small" @click="showSaveDialog">保存模板</button>
        <button class="pixel-btn small" @click="showLoadDialog">加载模板</button>
      </view>

      <!-- 模板列表 -->
      <view v-if="Object.keys(personaList).length > 0" class="template-list">
        <view v-for="(persona, name) in personaList" :key="name" class="template-item">
          <text class="template-name">{{ name }}</text>
          <view class="template-actions">
            <text class="action load" @click="loadTemplate(name)">加载</text>
            <text class="action delete" @click="deleteTemplate(name)">删除</text>
          </view>
        </view>
      </view>
      <view v-else class="empty-tip">暂无保存的模板</view>
    </view>

    <!-- 头像选择 -->
    <view class="section">
      <view class="section-title">选择头像</view>

      <!-- 你的头像 -->
      <view class="avatar-section">
        <text class="avatar-label">你的头像:</text>
        <view class="avatar-grid">
          <view
            v-for="avatar in userAvatars"
            :key="avatar.id"
            class="avatar-item"
            :class="{ selected: selectedUserAvatar === avatar.id }"
            @click="selectAvatar('user', avatar.id)"
          >
            <view class="pixel-avatar" :style="{ backgroundColor: avatar.color }">
              <view class="avatar-face">
                <view class="avatar-eyes">
                  <view class="avatar-eye"></view>
                  <view class="avatar-eye"></view>
                </view>
                <view class="avatar-mouth"></view>
              </view>
            </view>
            <text class="avatar-name">{{ avatar.name }}</text>
          </view>
        </view>
      </view>

      <!-- 前任头像 -->
      <view class="avatar-section">
        <text class="avatar-label">前任头像:</text>
        <view class="avatar-grid">
          <view
            v-for="avatar in exAvatars"
            :key="avatar.id"
            class="avatar-item"
            :class="{ selected: selectedExAvatar === avatar.id }"
            @click="selectAvatar('ex', avatar.id)"
          >
            <view class="pixel-avatar" :style="{ backgroundColor: avatar.color }">
              <view class="avatar-face">
                <view class="avatar-eyes">
                  <view class="avatar-eye"></view>
                  <view class="avatar-eye"></view>
                </view>
                <view class="avatar-mouth" :class="avatar.mood"></view>
              </view>
            </view>
            <text class="avatar-name">{{ avatar.name }}</text>
          </view>
        </view>
      </view>
    </view>

    <view class="form-container">
      <form @submit="handleSubmit">
        <!-- 性别选择 -->
        <view class="form-item">
          <label>前任的性别:</label>
          <radio-group @change="(e) => formData.gender = e.detail.value">
            <label class="radio-label">
              <radio value="male"/> <text>男</text>
            </label>
            <label class="radio-label">
              <radio value="female"/> <text>女</text>
            </label>
          </radio-group>
        </view>

        <!-- 单选题 -->
        <view class="form-item">
          <label>在感情中，{{ pronoun }}更倾向于？</label>
          <radio-group @change="(e) => formData.lovePreference = e.detail.value">
            <label class="radio-label">
              <radio value="enjoy_love" /> <text>享受被爱、被照顾</text>
            </label>
            <label class="radio-label">
              <radio value="take_care" /> <text>主动付出、安排一切</text>
            </label>
          </radio-group>
        </view>

        <view class="form-item">
          <label>遇到矛盾冲突时，{{ pronoun }}通常？</label>
          <radio-group @change="(e) => formData.conflictHandling = e.detail.value">
            <label class="radio-label">
              <radio value="reasoning" /> <text>讲道理、论对错</text>
            </label>
            <label class="radio-label">
              <radio value="feelings" /> <text>谈感受、要态度</text>
            </label>
          </radio-group>
        </view>

        <view class="form-item">
          <label>关于未来的计划，{{ pronoun }}？</label>
          <radio-group @change="(e) => formData.futurePlanning = e.detail.value">
            <label class="radio-label">
              <radio value="fantasy" /> <text>充满幻想，但很少行动</text>
            </label>
            <label class="radio-label">
              <radio value="practical" /> <text>极度务实，缺乏浪漫</text>
            </label>
          </radio-group>
        </view>

        <view class="form-item">
          <label>在金钱观上，{{ pronoun }}更偏向？</label>
          <radio-group @change="(e) => formData.moneyView = e.detail.value">
            <label class="radio-label">
              <radio value="enjoy_life" /> <text>及时行乐，注重体验</text>
            </label>
            <label class="radio-label">
              <radio value="save_money" /> <text>精打细算，规划未来</text>
            </label>
          </radio-group>
        </view>

        <!-- 多选题 -->
        <view class="form-item">
          <label>{{ pronoun }}最吸引你的特质是？（可多选）</label>
          <checkbox-group @change="(e) => formData.attractiveTraits = e.detail.value">
            <label class="checkbox-label">
              <checkbox value="attractive_outlook" /> <text>外貌出众，有魅力</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="humorous" /> <text>幽默风趣，能逗你开心</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="mature" /> <text>成熟稳重，给你安全感</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="talented" /> <text>才华横溢，有崇拜感</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="caring" /> <text>温柔体贴，非常细心</text>
            </label>
          </checkbox-group>
        </view>

        <view class="form-item">
          <label>导致你们分开的核心问题包括？（可多选）</label>
          <checkbox-group @change="(e) => formData.coreIssues = e.detail.value">
            <label class="checkbox-label">
              <checkbox value="communication_issues" /> <text>缺乏沟通，经常冷战</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="personality_mismatch" /> <text>性格不合，频繁争吵</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="future_planning_disagreements" /> <text>未来规划不一致</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="loyalty_issues" /> <text>一方或双方忠诚度问题</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="habitual_differences" /> <text>生活习惯差异太大</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="financial_problems" /> <text>经济问题或消费观冲突</text>
            </label>
          </checkbox-group>
        </view>

        <view class="form-item">
          <label>{{ pronoun }}在生活中有哪些让你介意的小毛病？（可多选）</label>
          <checkbox-group @change="(e) => formData.minorAnnoyances = e.detail.value">
            <label class="checkbox-label">
              <checkbox value="lazy" /> <text>懒惰，不爱做家务</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="addicted" /> <text>沉迷游戏或某种爱好</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="selfish" /> <text>过于自我，不考虑你的感受</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="lack_boundaries" /> <text>没有边界感</text>
            </label>
            <label class="checkbox-label">
              <checkbox value="broken_promises" /> <text>习惯性承诺，但经常做不到</text>
            </label>
          </checkbox-group>
        </view>

        <!-- 人格组合选择 -->
        <view class="form-item">
          <label>选择人格组合:</label>
          <view v-for="(personality, index) in personalityOptions" :key="index" class="personality-item">
            <text class="personality-label">{{ personality.label }}</text>
            <slider
              :value="getPersonalityStrength(personality.value)"
              min="1"
              max="10"
              step="1"
              activeColor="#ff6b9d"
              backgroundColor="#e0e0e0"
              @change="updatePersonalityStrength(personality.value, $event.detail.value)"
              class="custom-slider"
            />
            <text class="strength-value">{{ getPersonalityStrength(personality.value) }}/10</text>
          </view>
        </view>

        <!-- 文本输入框 -->
        <view class="form-item">
          <label>其他要补充的特征:</label>
          <textarea v-model="formData.otherFeatures" placeholder="请输入其他要补充的特征" />
        </view>

        <button form-type="submit" class="pixel-btn submit-btn">开始游戏</button>
      </form>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { savePersona, getPersonas, deletePersona, saveAvatar, getAvatar, AVATARS } from '../../utils/storage.js';

const personaList = ref({})
const selectedUserAvatar = ref('user1')
const selectedExAvatar = ref('ex1')

const userAvatars = AVATARS.user
const exAvatars = AVATARS.ex

const formData = ref({
  gender: '',
  lovePreference: '',
  conflictHandling: '',
  futurePlanning: '',
  moneyView: '',
  attractiveTraits: [],
  coreIssues: [],
  minorAnnoyances: [],
  otherFeatures: '',
  personalityTypes: {}
})

onMounted(() => {
  personaList.value = getPersonas()
  selectedUserAvatar.value = getAvatar('user')
  selectedExAvatar.value = getAvatar('ex')
})

const selectAvatar = (type, avatarId) => {
  if (type === 'user') {
    selectedUserAvatar.value = avatarId
  } else {
    selectedExAvatar.value = avatarId
  }
  saveAvatar(type, avatarId)
}

const pronoun = computed(() => {
  if (formData.value.gender === 'male') {
    return '他';
  } else if (formData.value.gender === 'female') {
    return '她';
  } else {
    return '';
  }
});

const showSaveDialog = () => {
  if (!formData.value.gender) {
    uni.showToast({
      title: '请先填写至少性别',
      icon: 'none'
    })
    return
  }
  uni.showModal({
    title: '保存模板',
    placeholderText: '请输入模板名称',
    editable: true,
    success: (res) => {
      if (res.confirm && res.content) {
        const name = res.content.trim()
        savePersona(name, { ...formData.value })
        personaList.value = getPersonas()
        uni.showToast({
          title: '模板已保存',
          icon: 'success'
        })
      }
    }
  })
}

const showLoadDialog = () => {
  const names = Object.keys(personaList.value)
  if (names.length === 0) {
    uni.showToast({
      title: '暂无保存的模板',
      icon: 'none'
    })
    return
  }

  const items = names.map((name, index) => ({
    id: index + 1,
    name: name
  }))

  // 使用操作菜单
  uni.showActionSheet({
    itemList: names,
    success: (res) => {
      loadTemplate(names[res.tapIndex])
    }
  })
}

const loadTemplate = (name) => {
  const persona = personaList.value[name]
  if (persona) {
    formData.value = { ...persona }
    uni.showToast({
      title: '模板已加载',
      icon: 'success'
    })
  }
}

const deleteTemplate = (name) => {
  uni.showModal({
    title: '确认删除',
    content: `确定要删除模板"${name}"吗？`,
    success: (res) => {
      if (res.confirm) {
        deletePersona(name)
        personaList.value = getPersonas()
        uni.showToast({
          title: '模板已删除',
          icon: 'success'
        })
      }
    }
  })
}

const handleSubmit = () => {
  if (!formData.value.gender) {
    uni.showToast({
      title: '请选择性别',
      icon: 'none',
      duration: 2000
    });
    return;
  }

  let description = '';

  if (formData.value.gender) {
    description += `1.性别: ${getGenderLabel(formData.value.gender)}\n`;
  }

  if (formData.value.lovePreference) {
    description += `2.${pronoun.value}在感情中更倾向于: ${getLovePreferenceLabel(formData.value.lovePreference)}\n`;
  }

  if (formData.value.conflictHandling) {
    description += `3.${pronoun.value}遇到矛盾冲突时通常: ${getConflictHandlingLabel(formData.value.conflictHandling)}\n`;
  }

  if (formData.value.futurePlanning) {
    description += `4.${pronoun.value}关于未来的计划: ${getFuturePlanningLabel(formData.value.futurePlanning)}\n`;
  }

  if (formData.value.moneyView) {
    description += `5.${pronoun.value}在金钱观上更偏向: ${getMoneyViewLabel(formData.value.moneyView)}\n`;
  }

  if (formData.value.attractiveTraits.length > 0) {
    const traits = formData.value.attractiveTraits.map(trait => getAttractiveTraitLabel(trait)).join(', ');
    description += `6.${pronoun.value}最吸引你的特质是: ${traits}\n`;
  }

  if (formData.value.coreIssues.length > 0) {
    const issues = formData.value.coreIssues.map(issue => getCoreIssueLabel(issue)).join(', ');
    description += `7.导致你们分开的核心问题包括: ${issues}\n`;
  }

  if (formData.value.minorAnnoyances.length > 0) {
    const annoyances = formData.value.minorAnnoyances.map(annoyance => getMinorAnnoyanceLabel(annoyance)).join(', ');
    description += `8.${pronoun.value}在生活中有哪些让你介意的小毛病: ${annoyances}\n`;
  }

  if (Object.keys(formData.value.personalityTypes).length > 0) {
    const personalities = Object.entries(formData.value.personalityTypes)
      .map(([type, strength]) => `${getPersonalityLabel(type)}(强度:${strength}/10)`)
      .join(', ');
    description += `人格组合: [${personalities}]\n`;
  }

  if (formData.value.otherFeatures.trim()) {
    description += `9.其他要补充的特征: ${formData.value.otherFeatures}\n`;
  }

  uni.navigateTo({
  	url: '/pages/game/game?item=' + description + '&userAvatar=' + selectedUserAvatar.value + '&exAvatar=' + selectedExAvatar.value
  })
};

const getGenderLabel = (value) => {
  switch (value) {
    case 'male': return '男';
    case 'female': return '女';
    case 'other': return '其他';
    default: return '';
  }
};

const getLovePreferenceLabel = (value) => {
  switch (value) {
    case 'enjoy_love': return '享受被爱、被照顾';
    case 'take_care': return '主动付出、安排一切';
    default: return '';
  }
};

const getConflictHandlingLabel = (value) => {
  switch (value) {
    case 'reasoning': return '讲道理、论对错';
    case 'feelings': return '谈感受、要态度';
    default: return '';
  }
};

const getFuturePlanningLabel = (value) => {
  switch (value) {
    case 'fantasy': return '充满幻想，但很少行动';
    case 'practical': return '极度务实，缺乏浪漫';
    default: return '';
  }
};

const getMoneyViewLabel = (value) => {
  switch (value) {
    case 'enjoy_life': return '及时行乐，注重体验';
    case 'save_money': return '精打细算，规划未来';
    default: return '';
  }
};

const getAttractiveTraitLabel = (value) => {
  switch (value) {
    case 'attractive_outlook': return '外貌出众，有魅力';
    case 'humorous': return '幽默风趣，能逗你开心';
    case 'mature': return '成熟稳重，给你安全感';
    case 'talented': return '才华横溢，有崇拜感';
    case 'caring': return '温柔体贴，非常细心';
    default: return '';
  }
};

const getCoreIssueLabel = (value) => {
  switch (value) {
    case 'communication_issues': return '缺乏沟通，经常冷战';
    case 'personality_mismatch': return '性格不合，频繁争吵';
    case 'future_planning_disagreements': return '未来规划不一致';
    case 'loyalty_issues': return '一方或双方忠诚度问题';
    case 'habitual_differences': return '生活习惯差异太大';
    case 'financial_problems': return '经济问题或消费观冲突';
    default: return '';
  }
};

const getMinorAnnoyanceLabel = (value) => {
  switch (value) {
    case 'lazy': return '懒惰，不爱做家务';
    case 'addicted': return '沉迷游戏或某种爱好';
    case 'selfish': return '过于自我，不考虑你的感受';
    case 'lack_boundaries': return '没有边界感';
    case 'broken_promises': return '习惯性承诺，但经常做不到';
    default: return '';
  }
};

const getPersonalityLabel = (value) => {
  switch (value) {
    case 'narcissistic': return '自恋型';
    case 'manipulative': return '诡辩型';
    case 'victim': return '受害者心态';
    default: return value;
  }
};

const getPersonalityStrength = (type) => {
  return formData.value.personalityTypes[type] || 5;
};

const updatePersonalityStrength = (type, strength) => {
  formData.value.personalityTypes[type] = strength;
};

const personalityOptions = [
  { label: '自恋型', value: 'narcissistic' },
  { label: '诡辩型', value: 'manipulative' },
  { label: '受害者心态', value: 'victim' }
];
</script>

<style lang="scss">
$pixel-color: #ff6b9d;
$pixel-bg: #1a1a2e;
$pixel-accent: #16213e;
$pixel-highlight: #e94560;

.container {
	min-height: 100vh;
	background-color: $pixel-bg;
	padding: 20rpx;
	padding-bottom: 60rpx;
}

.header {
  text-align: center;
  padding: 30rpx 0;

  .title {
    font-size: 40rpx;
    font-weight: bold;
    color: $pixel-color;
    text-shadow: 4rpx 4rpx 0px rgba(0, 0, 0, 0.3);
    letter-spacing: 4rpx;
  }
}

.section {
  background: rgba(255, 255, 255, 0.05);
  border: 4rpx solid rgba(255, 255, 255, 0.1);
  border-radius: 8rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;

  .section-title {
    color: $pixel-color;
    font-size: 28rpx;
    font-weight: bold;
    margin-bottom: 16rpx;
  }
}

.form-item {
  margin-bottom: 20rpx;

  label {
    display: block;
    margin-bottom: 10rpx;
    font-weight: bold;
    color: #fff;
    font-size: 28rpx;
  }

  input[type="text"],
  textarea {
    width: 100%;
    padding: 16rpx;
    box-sizing: border-box;
    border: 4rpx solid $pixel-color;
    border-radius: 8rpx;
    background: rgba(255, 255, 255, 0.1);
    color: #fff;
    font-size: 28rpx;
  }

  input::placeholder,
  textarea::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }

  textarea {
    height: 120rpx;
  }

  .help-text {
    font-size: 22rpx;
    color: rgba(255, 255, 255, 0.5);
    margin-top: 8rpx;
  }
}

.radio-label,
.checkbox-label {
  display: flex !important;
  align-items: center;
  margin-bottom: 12rpx;
  color: #ccc;
  font-size: 26rpx;

  text {
    margin-left: 8rpx;
  }
}

.template-btns {
  display: flex;
  gap: 20rpx;
  margin-bottom: 20rpx;
}

.pixel-btn {
  padding: 16rpx 30rpx;
  font-size: 26rpx;
  font-weight: bold;
  border-radius: 8rpx;
  text-align: center;
  background: linear-gradient(180deg, $pixel-color 0%, $pixel-highlight 100%);
  color: #fff;
  box-shadow: 4rpx 4rpx 0px rgba(0, 0, 0, 0.3);
  border: none;

  &.small {
    flex: 1;
  }

  &.submit-btn {
    width: 100%;
    padding: 24rpx;
    font-size: 32rpx;
    margin-top: 30rpx;
  }
}

.template-list {
  .template-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16rpx;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 8rpx;
    margin-bottom: 12rpx;

    .template-name {
      color: #fff;
      font-size: 26rpx;
    }

    .template-actions {
      display: flex;
      gap: 20rpx;

      .action {
        font-size: 24rpx;
        padding: 8rpx 16rpx;
        border-radius: 4rpx;

        &.load {
          background: $pixel-color;
          color: #fff;
        }

        &.delete {
          background: #e74c3c;
          color: #fff;
        }
      }
    }
  }
}

.empty-tip {
  color: rgba(255, 255, 255, 0.4);
  font-size: 24rpx;
  text-align: center;
  padding: 20rpx;
}

.form-container {
  background: rgba(255, 255, 255, 0.05);
  border: 4rpx solid rgba(255, 255, 255, 0.1);
  border-radius: 8rpx;
  padding: 20rpx;
}

.personality-item {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;

  .personality-label {
    width: 160rpx;
    color: #ccc;
    font-size: 24rpx;
  }

  .custom-slider {
    flex: 1;
  }

  .strength-value {
    width: 80rpx;
    text-align: right;
    color: $pixel-color;
    font-size: 24rpx;
  }
}

.avatar-section {
  margin-bottom: 30rpx;

  .avatar-label {
    display: block;
    color: #fff;
    font-size: 26rpx;
    margin-bottom: 16rpx;
  }

  .avatar-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;
  }

  .avatar-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 12rpx;
    border-radius: 8rpx;
    cursor: pointer;
    transition: all 0.2s;

    &.selected {
      background: rgba(255, 107, 157, 0.2);
      border: 2rpx solid $pixel-color;
    }

    .pixel-avatar {
      width: 100rpx;
      height: 100rpx;
      border-radius: 12rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 4rpx 4rpx 0 rgba(0, 0, 0, 0.2);

      .avatar-face {
        .avatar-eyes {
          display: flex;
          gap: 20rpx;
          justify-content: center;

          .avatar-eye {
            width: 12rpx;
            height: 12rpx;
            background: #000;
            border-radius: 2rpx;
          }
        }

        .avatar-mouth {
          width: 30rpx;
          height: 12rpx;
          background: #000;
          border-radius: 0 0 20rpx 20rpx;
          margin: 8rpx auto 0;

          &.angry {
            border-radius: 20rpx 20rpx 0 0;
            height: 16rpx;
          }
        }
      }
    }

    .avatar-name {
      margin-top: 8rpx;
      font-size: 20rpx;
      color: #ccc;
    }
  }
}
</style>
