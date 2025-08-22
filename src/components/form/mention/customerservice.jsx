export const CustomerService = {
    getCustomersSmall() {
        return new Promise((resolve) => {
            resolve([
                { id: 1, name: "Alice Anderson", representative: { image: "amyelsner.png" } },
                { id: 2, name: "Bob Brown", representative: { image: "annafali.png" } },
                { id: 3, name: "Charlie Clark", representative: { image: "bernardodominic.png" } },
                { id: 4, name: "David Davis", representative: { image: "elwinsharvill.png" } },
                { id: 5, name: "Eva Evans", representative: { image: "fionaswanson.png" } },
                { id: 6, name: "Frank Foster", representative: { image: "gavinootness.png" } },
                { id: 7, name: "Grace Green", representative: { image: "ianowens.png" } },
                { id: 8, name: "Henry Harris", representative: { image: "jonyjacobs.png" } },
                { id: 9, name: "Ivy Irving", representative: { image: "karljames.png" } },
                { id: 10, name: "Jack Johnson", representative: { image: "laurawalls.png" } },
                { id: 11, name: "Karen King", representative: { image: "lucyfischer.png" } },
                { id: 12, name: "Leo Lewis", representative: { image: "mariagarcia.png" } },
                { id: 13, name: "Mia Moore", representative: { image: "monicafoster.png" } },
                { id: 14, name: "Nathan Nelson", representative: { image: "nancytravis.png" } },
                { id: 15, name: "Olivia Owens", representative: { image: "paulyoung.png" } },
                { id: 16, name: "Peter Parker", representative: { image: "robertorodriguez.png" } },
                { id: 17, name: "Quinn Quinn", representative: { image: "stephenshaw.png" } },
                { id: 18, name: "Rachel Reed", representative: { image: "sophiamorris.png" } },
                { id: 19, name: "Sam Smith", representative: { image: "tamararodriguez.png" } },
                { id: 20, name: "Tina Turner", representative: { image: "tomclark.png" } },
                { id: 21, name: "Uma Underwood", representative: { image: "victorparker.png" } },
                { id: 22, name: "Victor Vega", representative: { image: "xavierross.png" } },
                { id: 23, name: "Wendy White", representative: { image: "yasminyoung.png" } },
                { id: 24, name: "Xander Xu", representative: { image: "zacharyford.png" } },
                { id: 25, name: "Yara Young", representative: { image: "zoeyadams.png" } },
                { id: 26, name: "Zack Zimmerman", representative: { image: "amyelsner.png" } },
            ]);
        });
    },
};
