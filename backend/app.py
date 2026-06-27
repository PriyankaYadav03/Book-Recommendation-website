# from flask import Flask, jsonify
# from flask_cors import CORS
# import pickle

# app = Flask(__name__)
# CORS(app)

# # Load models
# popular_df = pickle.load(open("models/popular.pkl", "rb"))
# books = pickle.load(open("models/books.pkl", "rb"))
# pt = pickle.load(open("models/pt.pkl", "rb"))
# similarity_scores = pickle.load(open("models/similarity_scores.pkl", "rb"))


# @app.route("/")
# def home():
#     return {
#         "message": "Backend is running successfully!"
#     }


# @app.route("/popular")
# def popular():

#     popular_books = []

#     for i in range(len(popular_df)):

#         popular_books.append({

#             "title": popular_df.iloc[i]["Book-Title"],

#             "author": popular_df.iloc[i]["Book-Author"],

#             "image": popular_df.iloc[i]["Image-URL-M"],

#             "votes": int(popular_df.iloc[i]["num_ratings"]),

#             "rating": round(float(popular_df.iloc[i]["avg_rating"]),2)

#         })

#     return jsonify(popular_books)


# if __name__ == "__main__":
#     app.run(debug=True)


from flask import Flask, jsonify, request
from flask_cors import CORS
import pickle
import numpy as np

app = Flask(__name__)
CORS(app)

popular_df = pickle.load(open("models/popular.pkl", "rb"))
books = pickle.load(open("models/books.pkl", "rb"))
pt = pickle.load(open("models/pt.pkl", "rb"))
similarity_scores = pickle.load(open("models/similarity_scores.pkl", "rb"))


@app.route("/")
def home():
    return {"message": "Backend Running"}


@app.route("/popular")
def popular():

    popular_books = []

    for i in range(len(popular_df)):

        popular_books.append({

            "title": popular_df.iloc[i]["Book-Title"],
            "author": popular_df.iloc[i]["Book-Author"],
            "image": popular_df.iloc[i]["Image-URL-M"],
            "votes": int(popular_df.iloc[i]["num_ratings"]),
            "rating": round(float(popular_df.iloc[i]["avg_rating"]),2)

        })

    return jsonify(popular_books)


def recommend_books(book_name):

    index = np.where(pt.index == book_name)[0]

    if len(index) == 0:
        return []

    similar_items = sorted(
        list(enumerate(similarity_scores[index[0]])),
        key=lambda x:x[1],
        reverse=True
    )[1:6]

    data = []

    for i in similar_items:

        temp_df = books[books["Book-Title"] == pt.index[i[0]]].drop_duplicates("Book-Title")

        item = {

            "title": temp_df.iloc[0]["Book-Title"],
            "author": temp_df.iloc[0]["Book-Author"],
            "image": temp_df.iloc[0]["Image-URL-M"]

        }

        data.append(item)

    return data


@app.route("/recommend", methods=["POST"])
def recommend():

    book_name = request.json["book_name"]

    recommendations = recommend_books(book_name)

    return jsonify(recommendations)


if __name__ == "__main__":
    app.run(debug=True)