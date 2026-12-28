import { CAROUSEL_CARDS } from "../../../constants/app.constants";
import { SwipeDirection } from "../../../constants/app.enums";
import { test, expect } from "../fixtures/screen.fixture";

test.describe("Swipe Screen Testing", async () => {
	test.beforeEach(async ({ homeScreen }) => {
		console.log("WDIO app launched");
		await homeScreen.homeScreen.waitFor({ state: "visible" });
		await homeScreen.openTab("Swipe");
	});
	test("@S1 Asserting user can navigate to swipe screen", async ({ swipeScreen }) => {
		// Assert user is on form screen
		await expect(swipeScreen.swipeScreen).toBeVisible();
	});

	test("@S2 Asserting user swipe horizontally", async ({ swipeScreen }) => {
		await swipeScreen.swipeScreen.waitFor({ state: "visible" });
		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.github.heading)).toBeVisible();
		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.github.subheading)).toBeVisible();

		await swipeScreen.carousel.swipe({ direction: SwipeDirection.LEFT });

		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.community.heading)).toBeVisible();
		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.community.subheading)).toBeVisible();

		await swipeScreen.carousel.swipe({ direction: SwipeDirection.LEFT });

		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.js.heading)).toBeVisible();
		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.js.subheading)).toBeVisible();

		await swipeScreen.carousel.swipe({ direction: SwipeDirection.LEFT });

		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.supportVideos.heading)).toBeVisible();
		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.supportVideos.subheading)).toBeVisible();

		await swipeScreen.carousel.swipe({ direction: SwipeDirection.LEFT });

		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.extendables.heading)).toBeVisible();
		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.extendables.subheading)).toBeVisible();

		await swipeScreen.carousel.swipe({ direction: SwipeDirection.LEFT });

		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.compatible.heading)).toBeVisible();
		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.compatible.subheading)).toBeVisible();

		await swipeScreen.carousel.swipe({ direction: SwipeDirection.RIGHT });

		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.extendables.heading)).toBeVisible();
		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.extendables.subheading)).toBeVisible();

		await swipeScreen.carousel.swipe({ direction: SwipeDirection.RIGHT });

		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.supportVideos.heading)).toBeVisible();
		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.supportVideos.subheading)).toBeVisible();

		await swipeScreen.carousel.swipe({ direction: SwipeDirection.RIGHT });

		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.js.heading)).toBeVisible();
		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.js.subheading)).toBeVisible();

		await swipeScreen.carousel.swipe({ direction: SwipeDirection.RIGHT });

		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.community.heading)).toBeVisible();
		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.community.subheading)).toBeVisible();

		await swipeScreen.carousel.swipe({ direction: SwipeDirection.RIGHT });

		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.github.heading)).toBeVisible();
		await expect(swipeScreen.selectByText(CAROUSEL_CARDS.github.subheading)).toBeVisible();
	});
});
