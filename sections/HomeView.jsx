import PopularTrends from "@/components/PopularTrends";
import PostGenerator from "@/components/Post/PostGenerator";
import Posts from "@/components/Post/Posts";
import css from "@/styles/Home.module.css";
import { Space, Spin, Typography } from "antd";
import FriendsSuggestion from "@/components/FriendsSuggestion";
import { Suspense } from "react";
const HomeView = () => {
  return (
    <div className={css.wrapper}>
      <div className={css.postsArea}>
        <PostGenerator />
        <Posts />
      </div>

      <div className={css.rightSide}>
        <Suspense
          fallback={
            <Space direction="vertical">
              <Spin />
              <Typography className="typoH4">Loading trends...</Typography>
            </Space>
          }
        >
          <PopularTrends />
        </Suspense>

        <FriendsSuggestion/>
      </div>
    </div>
  );
};

export default HomeView;
