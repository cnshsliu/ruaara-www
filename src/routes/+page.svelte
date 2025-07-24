<script lang="ts">
	//import { _ } from '$lib/paraglide/messages';

	let isMobileMenuOpen = false;

	function scrollToSection(sectionId: string) {
		document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
		isMobileMenuOpen = false;
	}

	function toggleMobileMenu() {
		isMobileMenuOpen = !isMobileMenuOpen;
	}

	function handleBooking() {
		// Simple mobile detection - check user agent
		const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
			navigator.userAgent
		);

		if (isMobile) {
			// Mobile: Open Taobao app
			window.location.href = 'taobao://item.taobao.com/item.htm?id=YOUR_TAOBAO_ITEM_ID';
		} else {
			// Desktop: Open Tmall store
			window.open('https://tmall.com/shop/YOUR_TMALL_STORE_URL', '_blank');
		}
	}

	function handleManualPDF() {
		window.open('user_manual.pdf', '_blank');
	}
</script>

<svelte:head>
	<title>Ruaara - 智能陪伴机器人</title>
	<meta name="description" content="革命性的AI智能玩具，为孩子提供个性化学习体验和情感陪伴" />
</svelte:head>

<!-- Navigation -->
<nav class="fixed top-0 right-0 left-0 z-50 border-b border-gray-200 bg-black/60 backdrop-blur-md">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex h-16 items-center justify-between">
			<!-- Logo -->
			<div class="flex items-center">
				<button
					on:click={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
					class="cursor-pointer"
				>
					<img
						src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/ruaara.svg"
						class="h-8 w-auto"
						alt="Ruaara"
					/>
				</button>
			</div>

			<!-- Desktop Navigation -->
			<div class="hidden items-center space-x-8 md:flex">
				<button
					on:click={() => scrollToSection('app')}
					class="font-medium text-white transition-colors hover:text-purple-300"
				>
					APP下载
				</button>
				<button
					on:click={handleManualPDF}
					class="font-medium text-white transition-colors hover:text-purple-300"
				>
					使用说明
				</button>
				<button
					on:click={handleBooking}
					class="rounded-lg bg-yellow-600 bg-gradient-to-r to-blue-600
          px-4 py-2 font-medium text-white transition-all hover:shadow-lg"
				>
					立即预订
				</button>
			</div>

			<!-- Mobile Menu Button -->
			<div class="md:hidden">
				<button
					class="text-white hover:text-purple-300"
					aria-label="菜单"
					on:click={toggleMobileMenu}
				>
					{#if isMobileMenuOpen}
						<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M6 18L18 6M6 6l12 12"
							/>
						</svg>
					{:else}
						<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M4 6h16M4 12h16M4 18h16"
							></path>
						</svg>
					{/if}
				</button>
			</div>
		</div>
	</div>

	<!-- Mobile Menu -->
	{#if isMobileMenuOpen}
		<div class="fixed top-16 right-0 left-0 z-50 bg-black/60 md:hidden">
			<div class="flex w-full items-center justify-center space-x-2 px-2 py-3">
				<button
					on:click={() => scrollToSection('app')}
					class="text-sm font-medium text-white hover:text-purple-300"
				>
					APP下载
				</button>
				<button
					on:click={handleManualPDF}
					class="text-sm font-medium text-white hover:text-purple-300"
				>
					使用说明
				</button>
				<button
					on:click={handleBooking}
					class="rounded bg-yellow-600 bg-gradient-to-r to-blue-600 px-3 py-1 text-sm font-medium text-white transition-all hover:shadow-lg"
				>
					立即预订
				</button>
			</div>
		</div>
	{/if}
</nav>

<!-- Hero Section -->
<section
	id="hero"
	class="relative overflow-hidden bg-cover bg-center bg-no-repeat pt-16 md:pt-20"
	style="background-image: url('https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/top.webp'); background-size: cover; background-position: center center;"
>
	<!-- Animated background overlay -->
	<div class="animated-bg absolute inset-0"></div>
	<div class="absolute inset-0 bg-gradient-to-r from-black/30 via-black/10 to-transparent"></div>

	<!-- Enhanced animated elements -->
	<div class="star star-1"></div>
	<div class="star star-2"></div>
	<div class="star star-3"></div>
	<div class="star star-4"></div>
	<div class="star star-5"></div>
	<div class="star star-6"></div>

	<div class="light-streak streak-1"></div>
	<div class="light-streak streak-2"></div>
	<div class="light-streak streak-3"></div>

	<div class="relative mx-auto max-w-7xl px-4 pt-8 sm:px-6 md:pt-20 lg:px-8">
		<div class="flex min-h-[430px] items-start pt-16 md:min-h-[600px] md:pt-0">
			<!-- Content -->
			<div class="ml-0 max-w-2xl text-left text-black lg:ml-8 lg:max-w-2xl">
				<!-- Desktop: Show everything -->
				<div class="hidden md:block">
					<h1 class="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
						<div class="bg-gradient-to-r from-blue-500 to-blue-300 bg-clip-text text-transparent">
							不只是玩具
						</div>
						<div class="bg-gradient-to-r from-blue-500 to-blue-300 bg-clip-text text-transparent">
							更是智慧伙伴
						</div>
					</h1>

					<p class="mx-auto mb-8 max-w-2xl text-lg text-gray-500 md:text-xl">
						陪伴机器人， 采用最新人工智能技术，
						<br />为3-12岁儿童提供个性化学习体验、 情感陪伴和成长记录，<br />让每个童年都有AI守护。
					</p>

					<div class="flex flex-col items-start justify-start gap-4 sm:flex-row">
						<button
							class="transform self-start rounded-xl bg-yellow-500 bg-gradient-to-r to-blue-600 px-8 py-2 font-semibold text-black
     shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
							on:click={handleBooking}
						>
							立即预订
						</button>
					</div>
					<div class="flex flex-col items-start space-y-2 pt-4 text-sm text-black">
						<div class="flex items-center">
							<span class="mr-2 text-green-400">●</span>
							已获10000+家庭信赖
							<span class="ms-10 mr-2 text-blue-400">●</span>
							成长专家推荐
						</div>
					</div>
				</div>

				<!-- Mobile: Show only title -->
				<div class="md:hidden">
					<h1 class="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
						<div class="bg-gradient-to-r from-blue-500 to-blue-300 bg-clip-text text-transparent">
							不只是玩具
						</div>
						<div class="bg-gradient-to-r from-blue-500 to-blue-300 bg-clip-text text-transparent">
							更是智慧伙伴
						</div>
					</h1>
					<div class="mt-12 flex flex-col items-start justify-start gap-4 sm:flex-row">
						<button
							class="transform self-start rounded-xl bg-yellow-500 bg-gradient-to-r to-blue-600 px-8 py-2 font-semibold text-black
     shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
							on:click={() => scrollToSection('cta')}
						>
							立即预订
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Mobile Content Section -->
<section class="bg-white py-8 md:hidden">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="max-w-2xl text-left text-black">
			<p class="mx-auto mb-8 max-w-2xl text-lg text-gray-500 md:text-xl">
				陪伴机器人， 采用最新人工智能技术，为3-12岁儿童提供个性化学习体验、 情感陪伴和成长记录，<br
				/>让每个童年都有AI守护。
			</p>

			<div class="flex flex-col items-start space-y-0 pt-0 text-sm text-black">
				<div class="flex items-center">
					<span class="mr-2 text-green-400">●</span>
					已获10000+家庭信赖
					<span class="ms-10 mr-2 text-blue-400">●</span>
					成长专家推荐
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Features Section -->
<section id="features" class="bg-white py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-16 text-center">
			<h2 class="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">AI 超能力，孩子成长加速器</h2>
			<p class="mx-auto max-w-3xl text-xl text-gray-600">
				每个孩子都是独特的，RUAARA 通过先进的人工智能技术，为每个孩子量身定制成长方案
			</p>
			<div class="mt-6">
				<p class="inline-block rounded-full bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-3 text-lg font-medium text-gray-700 shadow-sm md:text-xl">
					内置DeepSeek大模型能力，让成长充满爱与智慧
				</p>
			</div>
		</div>

		<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
			<!-- Feature 1 -->
			<div
				class="group rounded-2xl bg-gradient-to-br from-purple-50 to-transparent p-8 transition-all duration-300 hover:shadow-xl"
			>
				<div class="mb-4 flex items-center gap-3">
					<div
						class="flex h-16 w-16 items-center justify-center rounded-xl bg-purple-100 transition-transform group-hover:scale-110"
					>
						<span class="text-2xl">🧠</span>
					</div>
					<h3 class="text-xl font-semibold text-gray-900">智能对话学习</h3>
				</div>
				<p class="mb-4 text-gray-600">
					支持自然语言对话，回答孩子的"十万个为什么"，培养好奇心和批判思维。
				</p>
				<ul class="space-y-1 text-sm text-gray-500">
					<li>• 实时语音互动</li>
					<li>• 知识图谱答疑</li>
					<li>• 适龄内容过滤</li>
				</ul>
			</div>

			<!-- Feature 2 -->
			<div
				class="group rounded-2xl bg-gradient-to-br from-blue-50 to-transparent p-8 transition-all duration-300 hover:shadow-xl"
			>
				<div class="mb-4 flex items-center gap-3">
					<div
						class="flex h-16 w-16 items-center justify-center rounded-xl bg-blue-100 transition-transform group-hover:scale-110"
					>
						<span class="text-2xl">📚</span>
					</div>
					<h3 class="text-xl font-semibold text-gray-900">个性化学习</h3>
				</div>
				<p class="mb-4 text-gray-600">
					根据孩子年龄和兴趣，智能推荐学习内容，从识字算术到科学常识。
				</p>
				<ul class="space-y-1 text-sm text-gray-500">
					<li>• AI 课程规划</li>
					<li>• 进度实时跟踪</li>
					<li>• 学习报告生成</li>
				</ul>
			</div>

			<!-- Feature 3 -->
			<div
				class="group rounded-2xl bg-gradient-to-br from-green-50 to-transparent p-8 transition-all duration-300 hover:shadow-xl"
			>
				<div class="mb-4 flex items-center gap-3">
					<div
						class="flex h-16 w-16 items-center justify-center rounded-xl bg-green-100 transition-transform group-hover:scale-110"
					>
						<span class="text-2xl">❤️</span>
					</div>
					<h3 class="text-xl font-semibold text-gray-900">情感陪伴</h3>
				</div>
				<p class="mb-4 text-gray-600">
					识别孩子情绪变化，提供温暖的情感支持，成为孩子最好的倾诉对象。
				</p>
				<ul class="space-y-1 text-sm text-gray-500">
					<li>• 情绪识别技术</li>
					<li>• 心理健康关怀</li>
					<li>• 睡前故事陪伴</li>
				</ul>
			</div>

			<!-- Feature 4 -->
			<div
				class="group rounded-2xl bg-gradient-to-br from-yellow-50 to-transparent p-8 transition-all duration-300 hover:shadow-xl"
			>
				<div class="mb-4 flex items-center gap-3">
					<div
						class="flex h-16 w-16 items-center justify-center rounded-xl bg-yellow-100 transition-transform group-hover:scale-110"
					>
						<span class="text-2xl">🎨</span>
					</div>
					<h3 class="text-xl font-semibold text-gray-900">创意激发</h3>
				</div>
				<p class="mb-4 text-gray-600">通过绘画、音乐、故事创作等方式，激发孩子想象力和创造力。</p>
				<ul class="space-y-1 text-sm text-gray-500">
					<li>• AI 绘画指导</li>
					<li>• 音乐创作工具</li>
					<li>• 故事接龙游戏</li>
				</ul>
			</div>

			<!-- Feature 5 -->
			<div
				class="group rounded-2xl bg-gradient-to-br from-pink-50 to-transparent p-8 transition-all duration-300 hover:shadow-xl"
			>
				<div class="mb-4 flex items-center gap-3">
					<div
						class="flex h-16 w-16 items-center justify-center rounded-xl bg-pink-100 transition-transform group-hover:scale-110"
					>
						<span class="text-2xl">👨‍👩‍👧</span>
					</div>
					<h3 class="text-xl font-semibold text-gray-900">家长守护</h3>
				</div>
				<p class="mb-4 text-gray-600">家长可实时查看孩子使用情况，设置使用时间，接收成长报告。</p>
				<ul class="space-y-1 text-sm text-gray-500">
					<li>• 家长控制面板</li>
					<li>• 使用时长管理</li>
					<li>• 成长数据分析</li>
				</ul>
			</div>

			<!-- Feature 6 -->
			<div
				class="group rounded-2xl bg-gradient-to-br from-indigo-50 to-transparent p-8 transition-all duration-300 hover:shadow-xl"
			>
				<div class="mb-4 flex items-center gap-3">
					<div
						class="flex h-16 w-16 items-center justify-center rounded-xl bg-indigo-100 transition-transform group-hover:scale-110"
					>
						<span class="text-2xl">🔒</span>
					</div>
					<h3 class="text-xl font-semibold text-gray-900">安全守护</h3>
				</div>
				<p class="mb-4 text-gray-600">多重安全机制，保护孩子隐私，过滤不当内容，让家长放心。</p>
				<ul class="space-y-1 text-sm text-gray-500">
					<li>• 内容安全过滤</li>
					<li>• 数据加密存储</li>
					<li>• 隐私保护机制</li>
				</ul>
			</div>
		</div>
	</div>
</section>

<!-- App Download Section -->
<section id="app" class="bg-white py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-16 text-center">
			<h2 class="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">RUAARA App 下载</h2>
			<p class="mx-auto max-w-3xl text-xl text-gray-600">
				陪伴机器人配套的手机应用，提供更多互动功能和内容资源，随时陪伴，更多乐趣
			</p>
		</div>

		<div class="grid items-end gap-4 md:grid-cols-3">
			<!-- Feature 1 - Left image scaled down -->
			<div class="p-2">
				<img
					src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/app_download_2.webp"
					alt="app1"
					class="w-full rounded-xl object-contain"
					style="transform: scale(0.8);"
				/>
			</div>

			<!-- Feature 2 - Center image full size -->
			<div class="p-2">
				<img
					src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/app_download_1.webp"
					alt="app2"
					class="w-full rounded-xl object-contain"
				/>
			</div>

			<!-- Feature 3 - Right image scaled down -->
			<div class="p-2">
				<img
					src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/app_download_3.webp"
					alt="app3"
					class="w-full rounded-xl object-contain"
					style="transform: scale(0.8);"
				/>
			</div>
		</div>

		<div class="mt-12 flex justify-center">
			<img
				src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/qrcodes.webp"
				alt="app4"
				class="h-48 rounded-lg"
			/>
		</div>
	</div>
</section>

<!-- Appearance Section -->
<section id="pricing" class="bg-gray-50 py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-16 text-center">
			<h2 class="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">每个角度，每个细节</h2>
			<p class="text-xl text-gray-600">每个角度，散发着温暖, 每个细节，体现着诚意</p>
		</div>

		<div class="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
			<!-- Basic Plan -->
			<div class="rounded-2xl bg-white p-0 shadow-lg">
				<div class="mb-8 text-center">
					<div class="p-0">
						<img
							src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/view_front.webp"
							class="w-full rounded-xl object-contain"
							alt="front"
							style="transform: scale(0.8);"
						/>
					</div>
					<h3 class="mb-2 text-2xl font-bold text-gray-900">正面</h3>
					<p class="text-gray-600">可爱的手势，表情丰富的眼睛和粉红色的爪垫</p>
				</div>
			</div>
			<div class="rounded-2xl bg-white p-0 shadow-lg">
				<div class="mb-8 text-center">
					<div class="p-0">
						<img
							src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/view_back.webp"
							alt="back"
							class="w-full rounded-xl object-contain"
							style="transform: scale(0.8);"
						/>
					</div>
					<h3 class="mb-2 text-2xl font-bold text-gray-900">背面</h3>
					<p class="text-gray-600">经典熊猫设计，独特的黑白配色</p>
				</div>
			</div>
			<div class="rounded-2xl bg-white p-0 shadow-lg">
				<div class="mb-8 text-center">
					<div class="p-0">
						<img
							src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/view_right.webp"
							alt="right"
							class="w-full rounded-xl object-contain"
							style="transform: scale(0.8);"
						/>
					</div>
					<h3 class="mb-2 text-2xl font-bold text-gray-900">侧面</h3>
					<p class="text-gray-600">完美的比例展示出友好的轮廓</p>
				</div>
			</div>
		</div>
		<div
			class="mx-auto mt-5 flex w-full flex-col gap-6 rounded-2xl bg-white p-6 shadow-lg md:flex-row md:justify-center md:gap-x-24"
		>
			<div class="flex-1 text-center md:flex-none">
				<h3 class="mb-2 text-2xl font-bold text-gray-900">尺寸</h3>
				<p class="text-gray-600">25x20x18厘米</p>
			</div>
			<div class="flex-1 text-center md:flex-none">
				<h3 class="mb-2 text-2xl font-bold text-gray-900">重量</h3>
				<p class="text-gray-600">450克</p>
			</div>
			<div class="flex-1 text-center md:flex-none">
				<h3 class="mb-2 text-2xl font-bold text-gray-900">材料</h3>
				<p class="text-gray-600">严选毛绒</p>
			</div>
		</div>
	</div>
</section>

<!-- Safety Section -->
<section id="pricing" class="bg-gray-50 py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-16 text-center">
			<h2 class="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">安心陪伴</h2>
			<p class="text-xl text-gray-600">
				每个Ruaara都拥有全面的使用安全保障，采用优质材料和严格测试，以确保安心陪伴
			</p>
		</div>

		<div class="mx-auto flex w-fit flex-wrap justify-center gap-12">
			<div class="text-center">
				<div class="flex justify-center">
					<img
						src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/safety_material.webp"
						alt="material"
						class="h-24 w-24 rounded-xl object-contain"
						style="transform: scale(0.8);"
					/>
				</div>
				<h3 class="mb-2 text-2xl font-bold text-gray-900">食品级材料</h3>
				<p class="text-gray-600">食品级安全适合所有年龄段</p>
			</div>
			<div class="text-center">
				<div class="flex justify-center">
					<img
						src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/safety_compilence.webp"
						alt="compilence"
						class="h-24 w-24 rounded-xl object-contain"
						style="transform: scale(0.8);"
					/>
				</div>
				<h3 class="mb-2 text-2xl font-bold text-gray-900">质量认证</h3>
				<p class="text-gray-600">国际安全认证</p>
			</div>
			<div class="text-center">
				<div class="flex justify-center">
					<img
						src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/safety_protect.webp"
						alt="protect"
						class="h-24 w-24 rounded-xl object-contain"
						style="transform: scale(0.8);"
					/>
				</div>
				<h3 class="mb-2 text-2xl font-bold text-gray-900">内置保护</h3>
				<p class="text-gray-600">使用状况随时可见</p>
			</div>
			<div class="text-center">
				<div class="flex justify-center">
					<img
						src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/safety_test.webp"
						alt="test"
						class="h-24 w-24 rounded-xl object-contain"
						style="transform: scale(0.8);"
					/>
				</div>
				<h3 class="mb-2 text-2xl font-bold text-gray-900">严格测试</h3>
				<p class="text-gray-600">严格的质量控制流程</p>
			</div>
		</div>
	</div>
</section>

<!-- Scene Section -->
<section id="scenes" class="bg-white py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-16 text-center">
			<h2 class="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">真实场景，真实陪伴</h2>
			<p class="mx-auto max-w-3xl text-xl text-gray-600">
				每一个温馨瞬间，都有Ruaara的陪伴，让成长充满爱与智慧
			</p>
		</div>

		<!-- Scene 1 - Image right -->
		<div class="mb-16 grid items-center gap-12 lg:grid-cols-2">
			<div class="order-2 lg:order-1">
				<h3 class="mb-4 text-3xl font-bold text-gray-900">睡前故事时间</h3>
				<p class="text-lg text-gray-600">
					温柔的声音讲述着精彩的故事，陪伴孩子进入甜美的梦乡。
					智能识别孩子的情绪状态，选择最适合的睡前内容。
				</p>
			</div>
			<div class="order-1 lg:order-2">
				<img
					src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/scene-1.webp"
					class="w-full rounded-2xl shadow-lg"
					alt="睡前故事场景"
				/>
			</div>
		</div>

		<!-- Scene 2 - Image left -->
		<div class="mb-16 grid items-center gap-12 lg:grid-cols-2">
			<div>
				<img
					src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/scene-2.webp"
					class="w-full rounded-2xl shadow-lg"
					alt="学习辅导场景"
				/>
			</div>
			<div>
				<h3 class="mb-4 text-3xl font-bold text-gray-900">趣味学习时光</h3>
				<p class="text-lg text-gray-600">
					通过游戏化的方式学习新知识，从识字算术到科学常识。
					个性化课程设计，让每个孩子都能找到学习的乐趣。
				</p>
			</div>
		</div>

		<!-- Scene 3 - Image right -->
		<div class="grid items-center gap-12 lg:grid-cols-2">
			<div>
				<h3 class="mb-4 text-3xl font-bold text-gray-900">情感陪伴时刻</h3>
				<p class="text-lg text-gray-600">
					当孩子感到孤单或难过时，给予温暖的拥抱和安慰。 成为孩子最好的朋友，分享快乐，分担忧愁。
				</p>
			</div>
			<div>
				<img
					src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/scene-3.webp"
					class="w-full rounded-2xl shadow-lg"
					alt="情感陪伴场景"
				/>
			</div>
		</div>
	</div>
</section>

<!-- Testimonials Section -->
<section id="testimonials" class="bg-white py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-16 text-center">
			<h2 class="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">家长的真实反馈</h2>
			<p class="text-xl text-gray-600">听听已经使用Ruaara的家长们怎么说</p>
		</div>

		<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
			<!-- Testimonial 1 -->
			<div class="rounded-2xl bg-gray-50 p-8">
				<div class="mb-4 flex items-center">
					<div
						class="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 font-semibold text-purple-600"
					>
						李
					</div>
					<div class="ml-4">
						<h4 class="font-semibold text-gray-900">李女士</h4>
						<p class="text-sm text-gray-600">上海，7岁男孩妈妈</p>
					</div>
				</div>
				<div class="mb-4 text-yellow-400">★★★★★</div>
				<p class="text-gray-700">
					"Ruaara彻底改变了我们家的学习氛围！儿子现在每天主动学习，还会跟我分享Ruaara教他的新知识。最重要的是，它让学习变得有趣了。"
				</p>
			</div>

			<!-- Testimonial 2 -->
			<div class="rounded-2xl bg-gray-50 p-8">
				<div class="mb-4 flex items-center">
					<div
						class="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600"
					>
						张
					</div>
					<div class="ml-4">
						<h4 class="font-semibold text-gray-900">张先生</h4>
						<p class="text-sm text-gray-600">北京，5岁女孩爸爸</p>
					</div>
				</div>
				<div class="mb-4 text-yellow-400">★★★★★</div>
				<p class="text-gray-700">
					"女儿之前很害羞，有了Ruaara后变得开朗多了。AI会耐心听她说话，陪她画画，就像一个真正的小伙伴。我们家长也轻松了不少。"
				</p>
			</div>

			<!-- Testimonial 3 -->
			<div class="rounded-2xl bg-gray-50 p-8">
				<div class="mb-4 flex items-center">
					<div
						class="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 font-semibold text-green-600"
					>
						王
					</div>
					<div class="ml-4">
						<h4 class="font-semibold text-gray-900">王女士</h4>
						<p class="text-sm text-gray-600">深圳，9岁男孩妈妈</p>
					</div>
				</div>
				<div class="mb-4 text-yellow-400">★★★★★</div>
				<p class="text-gray-700">
					"作为双职工家庭，Ruaara简直是救星！它能辅导作业，还能发现孩子的兴趣点。每月的成长报告让我们更了解孩子了。"
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Customization Section -->
<section id="customization" class="bg-gray-50 py-24">
	<div class="w-full px-4 sm:px-6 lg:px-8">
		<div class="mb-16 text-center">
			<h2 class="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">定制服务</h2>
			<p class="mx-auto max-w-3xl text-xl text-gray-600">
				专属定制，只为特别的你，让每一份陪伴都独一无二
			</p>
		</div>

		<div class="flex w-full flex-col items-stretch gap-8 md:flex-row">
			<!-- Left card -->
			<div class="w-full md:w-1/3">
				<div class="h-full rounded-2xl bg-white p-0 shadow-lg">
					<img
						src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/customize-1.webp"
						class="w-full rounded-xl"
						alt="定制案例1"
					/>
					<div class="mt-4 p-6">
						<p class="text-gray-700 italic">
							"给女儿定制了她最喜欢的紫色，现在每晚都要抱着Ruaara睡觉"
						</p>
						<div class="mt-2 text-right text-sm text-gray-600">
							<p>---- 陈女士 / 产品经理 / 北京</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Center card -->
			<div class="w-full md:w-1/3">
				<div class="h-full rounded-2xl bg-white p-0 shadow-xl">
					<img
						src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/customize-2.webp"
						class="w-full rounded-xl"
						alt="定制案例2"
					/>
					<div class="mt-6 p-8">
						<p class="text-lg text-gray-700 italic">
							"儿子的名字绣在了Ruaara的耳朵上，他说这是专属于他的小伙伴"
						</p>
						<div class="mt-3 text-right text-sm text-gray-600">
							<p>---- 王先生 / 医生 / 上海</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Right card -->
			<div class="w-full md:w-1/3">
				<div class="h-full rounded-2xl bg-white p-0 shadow-lg">
					<img
						src="https://cdn.jsdelivr.net/gh/cnshsliu/ruaara-images@main/customize-3.webp"
						class="w-full rounded-xl"
						alt="定制案例3"
					/>
					<div class="mt-4 p-6">
						<p class="text-gray-700 italic">"选择了特别的蓝色主题，还加了女儿最喜欢的星星图案"</p>
						<div class="mt-2 text-right text-sm text-gray-600">
							<p>---- 李女士 / 设计师 / 深圳</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Animated Background Elements -->
<div class="particle particle-1"></div>
<div class="particle particle-2"></div>
<div class="particle particle-3"></div>
<div class="particle particle-4"></div>
<div class="particle particle-5"></div>

<div class="orb orb-1"></div>
<div class="orb orb-2"></div>
<div class="orb orb-3"></div>

<div class="shimmer-overlay">
	<div class="shimmer-line"></div>
</div>

<!-- CTA Section -->
<section id="cta" class="bg-gradient-to-r from-purple-600 to-blue-600 py-24">
	<div class="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
		<h2 class="mb-6 text-3xl font-bold text-white md:text-4xl">给孩子的童年加点AI魔法</h2>
		<p class="mb-8 text-xl text-purple-100">
			限时优惠：前100名预订用户享受8折优惠，再送价值199元定制保护套
		</p>
		<div class="flex flex-col justify-center gap-4 sm:flex-row">
			<button
				class="transform rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
				on:click={handleBooking}
			>
				立即预订享8折
			</button>
			<button
				class="rounded-xl border border-purple-500 bg-purple-700 px-8 py-4 font-semibold text-white transition-colors hover:bg-purple-800"
				on:click={() => scrollToSection('features')}
			>
				了解更多详情
			</button>
		</div>
		<p class="mt-4 text-sm text-purple-200">支持7天无理由退货 • 免费送货上门 • 专业客服指导</p>
	</div>
</section>

<style>
	/* Animated background elements */
	@keyframes float {
		0%,
		100% {
			transform: translateY(0px) rotate(0deg);
		}
		50% {
			transform: translateY(-20px) rotate(180deg);
		}
	}

	@keyframes pulse {
		0%,
		100% {
			opacity: 0.1;
			transform: scale(1);
		}
		50% {
			opacity: 0.3;
			transform: scale(1.1);
		}
	}

	@keyframes shimmer {
		0% {
			transform: translateX(-100%);
		}
		100% {
			transform: translateX(100%);
		}
	}

	/* Floating particles background */
	.particle {
		position: fixed;
		pointer-events: none;
		opacity: 0.1;
		z-index: -1;
	}

	.particle-1 {
		width: 4px;
		height: 4px;
		background: linear-gradient(45deg, #667eea, #764ba2);
		border-radius: 50%;
		animation: float 8s ease-in-out infinite;
		top: 20%;
		left: 10%;
	}

	.particle-2 {
		width: 6px;
		height: 6px;
		background: linear-gradient(45deg, #f093fb, #f5576c);
		border-radius: 50%;
		animation: float 10s ease-in-out infinite 2s;
		top: 60%;
		right: 15%;
	}

	.particle-3 {
		width: 3px;
		height: 3px;
		background: linear-gradient(45deg, #4facfe, #00f2fe);
		border-radius: 50%;
		animation: float 12s ease-in-out infinite 4s;
		bottom: 30%;
		left: 20%;
	}

	.particle-4 {
		width: 5px;
		height: 5px;
		background: linear-gradient(45deg, #ffecd2, #fcb69f);
		border-radius: 50%;
		animation: float 9s ease-in-out infinite 1s;
		top: 40%;
		right: 25%;
	}

	.particle-5 {
		width: 4px;
		height: 4px;
		background: linear-gradient(45deg, #a8edea, #fed6e3);
		border-radius: 50%;
		animation: float 11s ease-in-out infinite 3s;
		bottom: 20%;
		right: 30%;
	}

	/* Glowing orbs */
	.orb {
		position: fixed;
		pointer-events: none;
		z-index: -2;
		filter: blur(80px);
		opacity: 0.15;
		animation: pulse 15s ease-in-out infinite;
	}

	.orb-1 {
		width: 400px;
		height: 400px;
		background: radial-gradient(circle, #667eea, transparent);
		top: -200px;
		left: -200px;
	}

	.orb-2 {
		width: 300px;
		height: 300px;
		background: radial-gradient(circle, #f093fb, transparent);
		bottom: -150px;
		right: -150px;
		animation-delay: 5s;
	}

	.orb-3 {
		width: 250px;
		height: 250px;
		background: radial-gradient(circle, #4facfe, transparent);
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		animation-delay: 10s;
	}

	/* Subtle shimmer overlay */
	.shimmer-overlay {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		z-index: -1;
		overflow: hidden;
		opacity: 0.03;
	}

	.shimmer-line {
		position: absolute;
		top: 0;
		left: -100%;
		width: 100%;
		height: 100%;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
		animation: shimmer 8s ease-in-out infinite;
	}

	/* Responsive adjustments */
	@media (max-width: 768px) {
		.orb {
			width: 200px;
			height: 200px;
			filter: blur(40px);
		}

		.orb-1 {
			width: 250px;
			height: 250px;
		}

		.orb-2 {
			width: 200px;
			height: 200px;
		}

		.orb-3 {
			width: 150px;
			height: 150px;
		}
	}

	/* Animated background overlay for hero section */
	.animated-bg {
		background: linear-gradient(
			-45deg,
			#667eea 0%,
			#764ba2 25%,
			#f093fb 50%,
			#4facfe 75%,
			#667eea 100%
		);
		background-size: 400% 400%;
		animation: gradientShift 8s ease infinite;
		opacity: 0.3;
		mix-blend-mode: overlay;
	}

	@keyframes gradientShift {
		0% {
			background-position: 0% 50%;
		}
		50% {
			background-position: 100% 50%;
		}
		100% {
			background-position: 0% 50%;
		}
	}

	/* Enhanced floating particles */
	@keyframes twinkle {
		0%,
		100% {
			opacity: 0;
			transform: scale(0) rotate(0deg);
		}
		50% {
			opacity: 1;
			transform: scale(1) rotate(180deg);
		}
	}

	.star {
		position: absolute;
		width: 2px;
		height: 2px;
		background: white;
		border-radius: 50%;
		animation: twinkle 3s ease-in-out infinite;
		box-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
	}

	.star-1 {
		top: 20%;
		left: 15%;
		animation-delay: 0s;
	}
	.star-2 {
		top: 30%;
		right: 20%;
		animation-delay: 1s;
	}
	.star-3 {
		top: 50%;
		left: 10%;
		animation-delay: 2s;
	}
	.star-4 {
		top: 70%;
		right: 15%;
		animation-delay: 0.5s;
	}
	.star-5 {
		top: 40%;
		left: 25%;
		animation-delay: 1.5s;
	}
	.star-6 {
		top: 60%;
		right: 25%;
		animation-delay: 2.5s;
	}

	/* Flowing light streaks */
	@keyframes flow {
		0% {
			transform: translateX(-100%) translateY(-50%) rotate(-45deg);
			opacity: 0;
		}
		50% {
			opacity: 0.7;
		}
		100% {
			transform: translateX(200%) translateY(50%) rotate(-45deg);
			opacity: 0;
		}
	}

	.light-streak {
		position: absolute;
		width: 200px;
		height: 2px;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent);
		animation: flow 6s linear infinite;
	}

	.streak-1 {
		top: 30%;
		animation-delay: 0s;
	}
	.streak-2 {
		top: 60%;
		animation-delay: 2s;
	}
	.streak-3 {
		top: 80%;
		animation-delay: 4s;
	}
</style>
