# # 猜数字游戏

# import random

# # Level 0: 游戏开始前，只执行一次！
# player_name = input("你好，欢迎来到猜数字游戏！请输入你的名字：")
# print(f"欢迎来到猜数字游戏，{player_name}！祝你好运！")

# # Level 0: 进入主游戏循环
# while True:

#     # Level 1: 每一局新游戏的准备工作
#     secret_number = random.randint(1, 20)
#     print("\n--- 新的一局开始！让我们加油！ ---")
#     # print(f"(偷偷告诉你，秘密数字是：{secret_number})") # 调试时可以取消注释
#     guesses_left = 6
#     is_winner = False

#     # Level 1: 进入本局的猜测环节
#     while guesses_left > 0:
#         try:
#             # --- 把有风险的代码放进 try 代码块 ---
#             guess_str = input(f"你还有 {guesses_left} 次机会，请猜1-20之间的数字: ")
#             guess_int = int(guess_str)
#         except ValueError:
#             # --- 如果发生了 ValueError，就执行这里的代码 ---
#             print("警告：请输入一个有效的阿拉伯数字！")
#             continue  # 使用 continue 关键字，跳过本次循环的剩余部分，直接开始下一次提问

#         # 【这里是关键】把你的判断逻辑填入
#         if guess_int < secret_number:
#             print("你猜的数字小了，再接再厉吧！")
#         elif guess_int > secret_number:
#             print("你猜的数字大了，再接再厉吧！")
#         else:
#             print(f"恭喜你，{player_name}！你猜对了！")
#             is_winner = True
#             break  # 猜对了，跳出“猜测循环”

#         guesses_left -= 1

#     # Level 1: 单局游戏结算
#     if not is_winner:
#         print(f"哎呀，机会都用光了！正确的数字是 {secret_number}。")

#     # Level 1: 询问是否再玩一局
#     play_again = input("再来一局？(输入 'y' 或 'yes' 继续游戏，输入其他内容退出): ")

#     if play_again.lower() != 'y' and play_again.lower() != 'yes':
#         print(f"感谢游玩，{player_name}，下次再见！")
#         break  # 跳出“主游戏循环”，彻底结束游戏



#新游戏开始！
#石头剪刀布

import random

# Level 0: 游戏开始前，只执行一次！
player_name = input("你好，欢迎来到石头剪刀布！请输入你的名字：")
print(f"欢迎来到石头剪刀布，{player_name}！祝你玩得开心！")

options = ["rock", "paper", "scissors"]

computer_choice = random.choice(options)

# Level 0: 进入主游戏循环
while True:

    # Level 1: 每一局新游戏的准备工作
    print("\n--- 新的一局开始！让我们开始！ ---")
    print(f"(偷偷告诉你，电脑的选择是：{computer_choice})") # 调试时可以取消注释
    player_choice = input("请出拳：(输入 'rock'、'paper' 或 'scissors'):")

    # Level 1: 进入本局的猜测环节
    if player_choice not in options:
        print("警告：请输入 'rock'、'paper' 或'scissors' 中的一个！")
        continue  # 使用 continue 关键字，跳过本次循环的剩余部分，直接开始下一次提问

    if player_choice == computer_choice:
        print("平局！")
    elif (player_choice == "rock" and computer_choice == "scissors") or (player_choice == "paper" and computer_choice == "rock") or (player_choice == "scissors" and computer_choice == "paper"):
        print("你赢了！")
    else:
        print("你输了！")

    # Level 1: 询问是否再玩一局
    play_again = input("再来一局？(输入 'y' 或 'yes' 继续游戏，输入其他内容退出): ")

    if play_again.lower() != 'y' and play_again.lower() != 'yes':
        print(f"感谢游玩，{player_name}，下次再见！")
        break  # 跳出“主游戏循环”，彻底结束游戏

